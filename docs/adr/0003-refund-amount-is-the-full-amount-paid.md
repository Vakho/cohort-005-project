# The Refund Amount is always the full amount paid

A Refund Request offers exactly what the Buyer paid for the Purchase, fixed when the request is submitted, and an approval returns exactly that. There are no partial refunds: an Admin who wants to return less declines the request and deals with it outside Cadence. For a Team Licence this means the whole licence is refunded, which is only possible while none of its Seats has been claimed.

## Considered Options

- **List price for purchases not made at a purchasing-power price** (what the code did before). Dropped because it offered a Team Licence buyer the price of one Seat, and because the email told Buyers it was "the amount you paid" when it wasn't.
- **Let Admins approve a smaller amount.** Rejected to keep the promise in the request email true and the Refund Status simple.
- **Refund unclaimed Seats one by one.** Rejected; refunding a Team Licence once someone is learning on it is out of scope.
