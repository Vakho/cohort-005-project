# Cadence records Refunds but does not move money

Cadence has no payment provider, so approving a Refund Request records the Refund and ends access, while an Admin returns the money by hand in whatever system took the payment. Chargebacks (disputes a Buyer raises with their bank) are out of scope: Cadence doesn't model them, and they are never called refunds.

## Considered Options

- **Integrate a payment provider and refund automatically on approval.** Rejected for now because there is no provider to integrate with. If one is added, approval should trigger the payout, and this ADR should be replaced.
- **Model chargebacks next to Refund Requests.** Rejected because the app's earlier "chargeback" wording referred to things that were really Refund Requests, and keeping the two apart is what removed the confusion.
