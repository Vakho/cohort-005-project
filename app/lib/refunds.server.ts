import { and, eq, inArray, isNotNull, sql } from "drizzle-orm";
import { db } from "~/db";
import {
  coupons,
  lessonProgress,
  lessons,
  modules,
  purchases,
  refunds,
  videoWatchEvents,
  LessonProgressStatus,
  RefundStatus,
} from "~/db/schema";

// ─── Refund Eligibility ───
// One set of rules, shared by the course page (which decides whether to offer
// a Refund Request) and the refund action (which decides whether to accept
// one). See GLOSSARY.md for the terms.

export const REFUND_WINDOW_DAYS = 14;
export const MAX_WATCHED_SECONDS = 2 * 60 * 60;
export const MAX_COMPLETED_SHARE = 0.5;

export type RefundEligibilityFacts = {
  purchasedAt: string;
  amountPaid: number;
  hasOpenRefundRequest: boolean;
  hasClaimedSeat: boolean;
  lessonCount: number;
  completedLessonCount: number;
  watchedSeconds: number;
};

export type RefundEligibility =
  | { eligible: true; refundAmount: number; lastDayOfWindow: string }
  | { eligible: false; reason: string; status: 403 | 409 };

// The Refund Window is counted in whole calendar days, not hours — someone
// who buys at 23:00 should still get the whole of their fourteenth day.
export function calendarDay(when: Date): string {
  const month = String(when.getMonth() + 1).padStart(2, "0");
  const day = String(when.getDate()).padStart(2, "0");
  return `${when.getFullYear()}-${month}-${day}`;
}

function lastDayOfWindow(purchasedAtIso: string): string {
  const deadline = new Date(purchasedAtIso);
  deadline.setDate(deadline.getDate() + REFUND_WINDOW_DAYS);
  return calendarDay(deadline);
}

export function decideRefundEligibility(
  facts: RefundEligibilityFacts,
  now: Date
): RefundEligibility {
  if (facts.hasOpenRefundRequest) {
    return {
      eligible: false,
      reason: "You already have an open refund request on this purchase.",
      status: 409,
    };
  }

  if (facts.hasClaimedSeat) {
    return {
      eligible: false,
      reason: "A team licence cannot be refunded once a seat has been claimed.",
      status: 403,
    };
  }

  const today = calendarDay(now);
  const purchasedDay = calendarDay(new Date(facts.purchasedAt));
  const lastDay = lastDayOfWindow(facts.purchasedAt);

  if (today < purchasedDay || today > lastDay) {
    return {
      eligible: false,
      reason: `The ${REFUND_WINDOW_DAYS}-day refund window has closed.`,
      status: 403,
    };
  }

  if (
    facts.lessonCount > 0 &&
    facts.completedLessonCount / facts.lessonCount >= MAX_COMPLETED_SHARE
  ) {
    return {
      eligible: false,
      reason: "You have completed too much of this course to request a refund.",
      status: 403,
    };
  }

  if (facts.watchedSeconds >= MAX_WATCHED_SECONDS) {
    return {
      eligible: false,
      reason: "You have watched too much of this course to request a refund.",
      status: 403,
    };
  }

  // The Refund Amount is always what was paid for the Purchase.
  return {
    eligible: true,
    refundAmount: facts.amountPaid,
    lastDayOfWindow: lastDay,
  };
}

// ─── Queries ───

export function getLatestPurchase(userId: number, courseId: number) {
  return db
    .select()
    .from(purchases)
    .where(and(eq(purchases.userId, userId), eq(purchases.courseId, courseId)))
    .orderBy(sql`${purchases.createdAt} desc`)
    .get();
}

function hasOpenRefundRequest(purchaseId: number): boolean {
  const open = db
    .select({ id: refunds.id })
    .from(refunds)
    .where(
      and(
        eq(refunds.purchaseId, purchaseId),
        eq(refunds.status, RefundStatus.Requested)
      )
    )
    .get();

  return open !== undefined;
}

function hasClaimedSeat(purchaseId: number): boolean {
  const claimed = db
    .select({ id: coupons.id })
    .from(coupons)
    .where(
      and(eq(coupons.purchaseId, purchaseId), isNotNull(coupons.redeemedAt))
    )
    .get();

  return claimed !== undefined;
}

function getLessonIdsForCourse(courseId: number): number[] {
  return db
    .select({ id: lessons.id })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .where(eq(modules.courseId, courseId))
    .all()
    .map((row) => row.id);
}

function getCompletedLessonCount(userId: number, lessonIds: number[]): number {
  if (lessonIds.length === 0) return 0;

  const result = db
    .select({ count: sql<number>`count(*)` })
    .from(lessonProgress)
    .where(
      and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.status, LessonProgressStatus.Completed),
        inArray(lessonProgress.lessonId, lessonIds)
      )
    )
    .get();

  return result?.count ?? 0;
}

// Watched time is the furthest point reached in each lesson, summed.
function getWatchedSeconds(userId: number, lessonIds: number[]): number {
  if (lessonIds.length === 0) return 0;

  return db
    .select({
      furthest: sql<number>`max(${videoWatchEvents.positionSeconds})`,
    })
    .from(videoWatchEvents)
    .where(
      and(
        eq(videoWatchEvents.userId, userId),
        inArray(videoWatchEvents.lessonId, lessonIds)
      )
    )
    .groupBy(videoWatchEvents.lessonId)
    .all()
    .reduce((total, row) => total + row.furthest, 0);
}

/**
 * Whether the learner's latest Purchase of this course may receive a Refund
 * Request right now, and if so, the Refund Amount it would offer.
 */
export function getRefundEligibility(
  purchase: {
    id: number;
    userId: number;
    courseId: number;
    amountPaid: number;
    createdAt: string;
  },
  now: Date = new Date()
): RefundEligibility {
  const lessonIds = getLessonIdsForCourse(purchase.courseId);

  return decideRefundEligibility(
    {
      purchasedAt: purchase.createdAt,
      amountPaid: purchase.amountPaid,
      hasOpenRefundRequest: hasOpenRefundRequest(purchase.id),
      hasClaimedSeat: hasClaimedSeat(purchase.id),
      lessonCount: lessonIds.length,
      completedLessonCount: getCompletedLessonCount(purchase.userId, lessonIds),
      watchedSeconds: getWatchedSeconds(purchase.userId, lessonIds),
    },
    now
  );
}
