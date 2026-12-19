import { describe, expect, it } from "vitest";
import {
  decideRefundEligibility,
  type RefundEligibilityFacts,
} from "./refunds.server";

const purchasedAt = new Date(2026, 0, 1, 23, 0).toISOString();

const eligibleFacts: RefundEligibilityFacts = {
  purchasedAt,
  amountPaid: 1470,
  hasOpenRefundRequest: false,
  hasClaimedSeat: false,
  lessonCount: 10,
  completedLessonCount: 0,
  watchedSeconds: 0,
};

const dayAfterPurchase = new Date(2026, 0, 2, 12, 0);

describe("decideRefundEligibility", () => {
  it("offers what was paid for the purchase as the refund amount", () => {
    const result = decideRefundEligibility(eligibleFacts, dayAfterPurchase);
    expect(result).toEqual({
      eligible: true,
      refundAmount: 1470,
      lastDayOfWindow: "2026-01-15",
    });
  });

  it("still accepts on the fourteenth calendar day", () => {
    const result = decideRefundEligibility(
      eligibleFacts,
      new Date(2026, 0, 15, 23, 59)
    );
    expect(result.eligible).toBe(true);
  });

  it("refuses once the refund window has closed", () => {
    const result = decideRefundEligibility(
      eligibleFacts,
      new Date(2026, 0, 16, 0, 1)
    );
    expect(result).toMatchObject({ eligible: false, status: 403 });
  });

  it("refuses a second open refund request on the same purchase", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, hasOpenRefundRequest: true },
      dayAfterPurchase
    );
    expect(result).toMatchObject({ eligible: false, status: 409 });
  });

  it("refuses a team licence once a seat has been claimed", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, hasClaimedSeat: true },
      dayAfterPurchase
    );
    expect(result).toMatchObject({ eligible: false, status: 403 });
  });

  it("refuses once half the lessons are completed", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, completedLessonCount: 5 },
      dayAfterPurchase
    );
    expect(result).toMatchObject({ eligible: false, status: 403 });
  });

  it("accepts just under half the lessons completed", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, completedLessonCount: 4 },
      dayAfterPurchase
    );
    expect(result.eligible).toBe(true);
  });

  it("refuses once two hours have been watched", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, watchedSeconds: 2 * 60 * 60 },
      dayAfterPurchase
    );
    expect(result).toMatchObject({ eligible: false, status: 403 });
  });

  it("accepts just under two hours watched", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, watchedSeconds: 2 * 60 * 60 - 1 },
      dayAfterPurchase
    );
    expect(result.eligible).toBe(true);
  });

  it("accepts on the day of purchase itself", () => {
    const result = decideRefundEligibility(
      eligibleFacts,
      new Date(2026, 0, 1, 23, 30)
    );
    expect(result.eligible).toBe(true);
  });

  it("refuses a date before the day of purchase", () => {
    const result = decideRefundEligibility(
      eligibleFacts,
      new Date(2025, 11, 31, 12, 0)
    );
    expect(result).toMatchObject({ eligible: false, status: 403 });
  });

  it("skips the completion limit for a course with no lessons", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, lessonCount: 0, completedLessonCount: 0 },
      dayAfterPurchase
    );
    expect(result.eligible).toBe(true);
  });

  it("offers a team licence everything that was paid for its seats", () => {
    const result = decideRefundEligibility(
      { ...eligibleFacts, amountPaid: 10 * 4900 },
      dayAfterPurchase
    );
    expect(result).toMatchObject({ eligible: true, refundAmount: 49000 });
  });

  it("reports an open request before any other reason", () => {
    const result = decideRefundEligibility(
      {
        ...eligibleFacts,
        hasOpenRefundRequest: true,
        hasClaimedSeat: true,
        watchedSeconds: 10 * 60 * 60,
      },
      new Date(2026, 1, 1)
    );
    expect(result).toMatchObject({ eligible: false, status: 409 });
  });
});
