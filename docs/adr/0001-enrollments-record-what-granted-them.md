# Enrollments record what granted them

A Refund must end only the Enrollments its own Purchase granted. A Buyer who also holds the course through another Purchase or Seat keeps that access. So each Enrollment records whether a Purchase or a claimed Seat granted it, and which one. Existing Enrollments are backfilled by matching them to the user's Purchase of that course, or to the Seat they claimed.

## Considered Options

- **Work out access live from Purchases and Seats** (a Learner has access while any of their un-refunded Purchases or claimed Seats covers the course). This needs no new link. We rejected it because every lesson-access check would then have to join Purchases, Seats and Refunds, when today it only looks up one Enrollment.

## Consequences

- Ending an Enrollment keeps the Learner's lesson progress. A Learner who buys the course again picks up where they left off, and nothing about a refunded Learner is lost.
