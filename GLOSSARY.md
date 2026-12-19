# Cadence

A course platform where learners buy courses, work through their lessons, and can ask for their money back.

## Language

### Buying

**Learner**:
A person who takes courses on Cadence.
_Avoid_: Student, user, customer

**Buyer**:
The person who made a **Purchase**; someone who buys for themselves is both the **Buyer** and a **Learner**.
_Avoid_: Customer, purchaser

**Instructor**:
The person who owns a course and earns from its **Purchases**.
_Avoid_: Teacher, author, creator

**Admin**:
A Cadence staff member who decides **Refund Requests**, never one where they are the **Buyer**.
_Avoid_: Staff, moderator

**Course Status**:
Where a course stands: Draft (being written), Published (can be bought), or Archived (can no longer be bought). Archiving stops new **Purchases** only; existing **Enrollments** and **Refund Eligibility** are unaffected.

**Purchase**:
One person buying a course, either for themselves or as a **Team Licence**.
_Avoid_: Order, transaction, enrollment

**Team**:
A **Team Manager** and their **Team Licences**; each **Team** has exactly one **Team Manager**. Claiming a **Seat** doesn't make a **Learner** part of a **Team**.
_Avoid_: Organisation, company, account

**Team Manager**:
The **Buyer** who runs a **Team** and hands out its **Seat Codes**.
_Avoid_: Team admin, team owner, team member

**Team Licence**:
A **Purchase** of several **Seats** in one course, made on behalf of a **Team**.
_Avoid_: Team purchase, bulk purchase

**Seat**:
One place on a **Team Licence** that a **Learner** claims to take the course. No **Seat** can be claimed while its **Team Licence** has an **Open Refund Request**.
_Avoid_: Coupon, code

**Seat Code**:
The single-use code a **Team Manager** gives out so that a **Learner** can claim one **Seat**.
_Avoid_: Coupon, voucher, redemption code

**Enrollment**:
A **Learner**'s right to take one course, granted by a **Purchase** or a claimed **Seat**. Their lesson progress is history that outlives the **Enrollment**.
_Avoid_: Access, subscription, purchase

**Purchasing-Power Price**:
A discount set by the **Buyer**'s country, on a course whose **Instructor** has opted it in.
_Avoid_: PPP discount, regional discount

**Purchase Country**:
The country recorded when a **Purchase** is made.

**Regional Lock**:
The rule that a course bought at a **Purchasing-Power Price** can only be viewed from its **Purchase Country**; a full-price **Purchase** is never locked. A locked-out **Learner** still holds their **Enrollment**.
_Avoid_: PPP block, geo-block

**Watch Time**:
The furthest point a **Learner** reached in each lesson's video, added up across lessons, so rewatching adds nothing and skipping ahead counts as watched.
_Avoid_: Time watched, viewing time

**Completed Lesson**:
A lesson the **Learner** has marked complete themselves; watching it to the end doesn't complete it.
_Avoid_: Finished lesson, passed lesson

**Gross Revenue**:
What **Buyers** paid for an **Instructor**'s courses, counting only **Purchases** without a **Refund**, in the period each was bought.
_Avoid_: Sales, income

### Refunds

**Refund Request**:
A **Buyer**'s ask to get their money back for one **Purchase**, which they choose, decided by an **Admin**. A **Purchase** can collect many over time but has at most one **Open Refund Request**.
_Avoid_: Reversal, chargeback, cancellation

**Open Refund Request**:
A **Refund Request** whose **Refund Status** is Requested.
_Avoid_: Pending refund, pending chargeback

**Refund Status**:
Where a **Refund Request** stands: Requested (awaiting a decision), Approved or Declined (by an **Admin**), or Withdrawn (by the **Buyer**). Only a Requested one can change, and every other status is final.

**Decline Reason**:
The explanation an **Admin** must give the **Buyer** when declining a **Refund Request**.
_Avoid_: Rejection note

**Refund Amount**:
The money a **Refund Request** offers: what was paid for the **Purchase**, fixed when the request is submitted.
_Avoid_: Refundable amount, amount you paid

**Refund**:
Money returned to a **Buyer** for a **Purchase**, equal to the **Refund Amount**, which exists only once a **Refund Request** is Approved. The money itself moves outside Cadence. A **Refund** ends every **Enrollment** its **Purchase** granted, and any unclaimed **Seats**, but never access granted by another **Purchase**. A **Purchase** has at most one **Refund**, and after it the **Purchase** is never eligible again.
_Avoid_: Reversal, chargeback, cancellation, declined refund, partial refund

**Refund Window**:
The 14 calendar days following a **Purchase**, during which a **Refund Request** may be submitted. It limits submitting, not deciding.

**Refund Eligibility**:
Whether a **Purchase** may receive a **Refund Request** right now. It must have cost something and be inside its **Refund Window**. For a **Purchase** the **Buyer** made for themselves, since the **Purchase** the **Learner** must have under two hours of **Watch Time** and **Completed Lessons** making up under half the course's lessons at the time of the request. For a **Team Licence**, no **Seat** may have been claimed. It is judged once, when the request is submitted, and being under a **Regional Lock** doesn't change it.
