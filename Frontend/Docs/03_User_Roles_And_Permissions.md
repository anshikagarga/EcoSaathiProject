

# **🌱 EcoSaathi — Phase 0, Task 0.3**

## **Final User Roles & Permissions Architecture**

All four decisions are finalized. We'll use these rules as the foundation for EcoSaathi's authentication, database design and backend authorization.

## **1. Final user roles**

[Smiling avatar with eco badge | Free Photo Illustration - rawpixel](https://images.openai.com/static-rsc-4/CExDHfESHLE7DicV58yrcYtFi1HcqCIPOHZTpZ53erq9L6561Tx5YexTwk1AmfH_kN6QaZP2R6ydWi9AXu--tAizSgFVewgI2sPZdbIirXmXmcLxxwxSaX0Wzsx-SD7PVIP8pTsWY8RICPQCc1lJ4fXgX-5GuVOyndmUKAW0S8w?purpose=inline)

**1. Resident**

Community member

- Manage own profile.
- Track eco habits.
- Submit activity evidence.
- Join events and challenges.
- Earn points and badges.
- View personal progress.

[VeBetter Apps | Vote on Real Projects in the DAO](https://images.openai.com/static-rsc-4/l2omBoa98RCWIOGCBMgH7gWtk2nDWs57LOql7S4jCg05tk0ZNkT9npjFCLfUr8nVHoQzgnvqoRfxSJq41lRoQxnDZwIdhJDqUZ6Tr0kiCw3tjC6Vx7ReKN7qXVOhjM5Q4L3T0AwZCWcgu3VGYStfjmkn88WolydJHIm38xG1Np0?purpose=inline)

**2. Society Admin**

Society-level manager

- Manage assigned society residents.
- Create and manage events.
- Create and manage challenges.
- Verify assigned activities.
- Monitor society participation.
- View society analytics.

[Robot Saying Hello 3D Icons - Free Download in PNG, glTF](https://images.openai.com/static-rsc-4/JjxPH2re9jkpf5sfGHts4hNJRblWAwQ2hTm-LUIjCfU_oKeSIdHwfHosYT4b2zCejc2t8bjFuIUsSSu0qeVwoTozg1lQqZX0CgnHtfLnGUtti6qvV7n4EnrVHW4tbfRiM7fOt6HmT-r7Z9Cjxf_gvQFUe0StIiYRciUZW4N7j-c?purpose=inline)

**3. Platform Admin**

Super administrator

- Create and manage societies.
- Create Society Admin accounts.
- Manage platform users.
- Monitor platform-wide activity.
- Manage configurations.
- View platform analytics.

[Friendly Green Cartoon Mascot in Playground](https://images.openai.com/static-rsc-4/Z3-h5e1KhWSSCj_EsJfUCUVG7ecGFFAFKaR6QxgCinxgL7u45c96DRFWKqKHzxOUXloWFeESHw7RhPO8s1S1O7bYD5qs2vyM0sc-8KRaq_7DlnRQR3kz5ML7Zuple8fRVa07Cxcw-WDJodiPch27No87mQSpXC55qVzn16WydK8?purpose=inline)

**4. Guest / Visitor**

Public access

- Explore public website.
- Read sustainability guides.
- Explore public initiatives.
- Register for EcoSaathi.

## **2. Final decision summary**

| Decision               | Finalized rule          |
| ---------------------- | ----------------------- |
| User roles             | Four roles              |
| Society joining        | Admin approval required |
| Society Admin creation | Only Platform Admin     |
| Activity verification  | Assigned Society Admin  |

## **3. Resident registration workflow**

This will be our official onboarding workflow.

**Guest visits EcoSaathi**

**Creates Resident account**

**Selects residential society**

**Pending admin approval**

Pending

**Society Admin approves**

Approved

**Resident dashboard unlocked**

Rejected requests will remain unable to access resident-only features. Users should be able to see their request status.

## **4. Backend security architecture**

We'll implement the following:

| Security component         | Responsibility                          |
| -------------------------- | --------------------------------------- |
| Authentication             | Verify user identity                    |
| RBAC                       | Check user role                         |
| Society isolation          | Restrict access to assigned society     |
| Approval middleware        | Restrict pending residents              |
| Verification authorization | Only assigned admin can approve         |
| Audit logs                 | Record important administrative actions |

**Important technical decision:** We'll use `role`, `societyId` and `membershipStatus` as separate concepts. This prevents society membership approval from being confused with account authentication.

Proposed roles:

```
role: [
  "RESIDENT",
  "SOCIETY_ADMIN",
  "PLATFORM_ADMIN"
]

membershipStatus: [
  "PENDING",
  "APPROVED",
  "REJECTED"
]
```

Guests will be public visitors, not privileged database accounts.



We'll convert our product vision into clear development requirements before designing the database and APIs.

**One milestone at a time. No rushed coding. We're building a real product.** 🌱❤️