

# **Phase 0 — Task 0.4: Functional Requirements**



CURRENT TASK

Product Foundation



## **1. What are Functional Requirements?**

Functional requirements define exactly **what the system must do**.

For example:

- Resident should be able to register.
- Society Admin should approve resident requests.
- Residents should be able to track eco-friendly habits.
- Verified activities should generate green points.
- Admin should be able to create community challenges.

Hum har feature ko implementable requirements mein convert karenge.

## **2. Proposed functional requirements**

Ye EcoSaathi ke MVP ke liye initial requirements hain.

**FR-01: Authentication & Registration**

- Resident registration and login.
- Secure password storage.
- Logout functionality.
- Profile management.
- Society selection during registration.
- Society membership approval workflow.
- Role-based dashboard redirection.

**FR-02: Resident Dashboard**

- Display personal overview.
- Show green points balance.
- Show completed eco activities.
- Show upcoming events.
- Show active challenges.
- Display activity history.

**FR-03: Eco Habit Tracking**

- Display available eco habits.
- Allow daily activity submissions.
- Prevent duplicate daily submissions where applicable.
- Maintain activity history.
- Support evidence uploads for selected activities.

**FR-04: Waste Management**

- Explain dry and wet waste segregation.
- Display waste disposal guidelines.
- Provide practical sustainability tips.

**FR-05: Community & Challenges**

- Display community events.
- Allow residents to participate.
- Display available challenges.
- Track challenge participation.
- Allow Society Admins to create and manage initiatives.

**FR-06: Green Points & Recognition**

- Award points according to defined rules.
- Support pending verification.
- Maintain points transaction history.
- Display achievement badges.
- Prevent duplicate point awards.

**FR-07: Society Admin Dashboard**

- View residents in assigned society.
- Approve or reject membership requests.
- Review selected activity submissions.
- Create and manage events.
- Create and manage challenges.
- View society statistics.

**FR-08: Platform Admin Dashboard**

- Create and manage societies.
- Create Society Admin accounts.
- Manage platform users.
- View platform-wide statistics.

**FR-09: Analytics**

- Total registered residents.
- Active residents.
- Completed activities.
- Challenge participation.
- Society-level engagement statistics.

**FR-10: Notifications & System Feedback**

- Registration confirmation.
- Society approval/rejection notification.
- Activity verification status.
- Challenge and event updates.
- Success and error messages.

## **3. Important business rules**

These rules will guide backend implementation.

| ID    | Business rule                                                   |
| ----- | --------------------------------------------------------------- |
| BR-01 | Pending residents cannot access resident features.              |
| BR-02 | Residents can only access their own private activity records.   |
| BR-03 | Society Admins can only manage their assigned society.          |
| BR-04 | Only authorized admins can verify selected activities.          |
| BR-05 | Points are awarded only according to defined eligibility rules. |
| BR-06 | Duplicate submissions cannot generate duplicate rewards.        |
| BR-07 | Every points transaction must be traceable.                     |
| BR-08 | Environmental impact must use documented calculation formulas.  |

## **4. Let's finalize four important product behaviours**

Before locking Task 0.4, we need four decisions.

**Q1. How should daily eco habits work?**

Predefined daily habits (recommended)

Residents create their own habits

Predefined + custom habits

**Q2. Which activities require photo evidence?**

Only selected activities (recommended)

Every activity

No photo evidence

**Q3. When should green points be awarded?**

After required verification (recommended)

Immediately after submission

Immediately for basic habits; after approval for selected activities

**Q4. Which notifications should MVP support?**

In-app notifications only (recommended)

Email notifications only

In-app + email notifications

Confirm functional requirements&#x20;


One step at a time. We're building something meaningful. 🌱❤️