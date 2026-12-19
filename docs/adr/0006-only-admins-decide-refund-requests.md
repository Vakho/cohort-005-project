# Only Admins decide Refund Requests, and never their own

Refund Requests are approved or declined by Admins only, never by the Instructor who owns the course, even though the code's `isStaff` treats both as speaking for the course. An Admin who is the Buyer can't decide their own request; another Admin must.

## Considered Options

- **Let anyone with `isStaff` decide.** Rejected because an Instructor loses earnings on every approved Refund, so they have a financial stake in declining.
