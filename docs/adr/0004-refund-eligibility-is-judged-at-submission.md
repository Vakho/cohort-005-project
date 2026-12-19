# Refund Eligibility is judged once, at submission

Whether a Purchase may get a Refund Request is checked only when the Buyer submits. The conditions: something was paid, it's inside the 14-day Refund Window, and for a Purchase the Buyer made for themselves, under 2 hours of Watch Time and under half the lessons completed since the Purchase. A Team Licence instead needs no Seat claimed. While the request is open, the Learner keeps full access, and an Admin may decide it even after the window has closed. The Admin sees how much of the course has been used since submitting, and can decline a request that looks like abuse.

## Considered Options

- **Check eligibility again when the Admin decides.** Rejected because a slow Admin would then cost the Buyer their refund through no fault of their own.
- **Suspend access while a request is open.** Rejected because Withdrawn and Declined requests would then have to restore access, and an honest Buyer who changes their mind would be locked out in the meantime.

## Consequences

- The course page and the submit route must run the same check, so it lives in one place. The two used to drift: only the page checked the completion limit.
- Usage is counted only from the moment of the Purchase. ADR 0001 keeps a refunded Learner's progress, so counting all of it would make a repeat Purchase ineligible from its first minute.
- The Buyer's own usage never counts against a Team Licence, because no one learns through an unclaimed one.
