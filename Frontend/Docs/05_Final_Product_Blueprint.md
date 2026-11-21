Let's complete the final planning task! 🌱❤️

We're now at the last task of EcoSaathi's Product Foundation.

# **Phase 0 — Task 0.5: Final Product Blueprint**



CURRENT TASK

4/5 TASKS COMPLETED



**Objective:** Convert everything we've decided in Phase 0 into one complete technical and product blueprint that will guide the actual development.

This blueprint will become our project's single source of truth. We won't randomly change features, architecture or technologies while coding.

## **1. EcoSaathi — Product identity**

[Малоэтажные жилые комплексы: альтернатива городским новостройкам в 2026 году](https://images.openai.com/static-rsc-4/tButRoyODqvl9-gekfmk_vvjf0Dit7oTvtXbzEB1FY_qCIufZWu0DPhtXTJ5r3wMoAWw7pNgHorwB-P1FQkpS4D26OWPHdeKLfPXG-7cZS12suGXiKivjTZRw7-jOvc6QMN1lbUHNEupoAtzyQKxsmPstKfcJ1NsP2yIkj7woE8?purpose=inline)

[kraniklen.ru](https://kraniklen.ru/maloetaznye-zilye-kompleksy-al-ternativa-gorodskim-novostrojkam-v-2026-godu?utm_source=chatgpt.com)

# **EcoSaathi**

**Building Greener Communities, Together.**

EcoSaathi is a multi-society sustainability platform that encourages residents to adopt eco-friendly habits, participate in community initiatives, manage waste responsibly and track their environmental contributions.

**Product audience:** Everyone — residents, society administrators and platform administrators.

**First real-world pilot:** One residential society.

**Long-term vision:** A scalable sustainability platform for multiple residential communities across India.

## **2. Final technology stack**

These are the previously established technology choices.

**Frontend**

React.js

Vite

React Router

Tailwind CSS

GSAP (later)

**Backend**

Node.js

Express.js

REST APIs

JWT

**Database**

MongoDB

Mongoose

**Development tools**

Git

GitHub

Postman

**Future experience and intelligence**

Three.js

GLSL Shaders

GSAP

Python

Data Science

AI/ML

Architecture decision: **Modular Monolithic Architecture with REST APIs.**

We will not start with microservices or complicated AI infrastructure.

## **3. High-level system architecture**

**EcoSaathi Frontend**

React + Vite

Public Website · Resident Dashboard · Admin Dashboard

**REST API Layer**

Node.js + Express.js

Authentication · Validation · Authorization

**Business Logic Modules**

Users · Societies · Habits · Waste · Community

Verification · Points · Notifications · Analytics

**MongoDB Database**

Mongoose Models · Relationships · Transactions where supported

Supporting services:

- JWT-based authentication.
- Image storage for activity evidence.
- Email delivery for notifications.
- In-app notification storage.
- Centralized error handling and logging.

## **4. Frontend module structure**

| Module             | Main responsibility                   |
| ------------------ | ------------------------------------- |
| Public Website     | Home, About, Features, Contact        |
| Authentication     | Register, Login, Profile              |
| Resident Dashboard | Overview and progress                 |
| Eco Habits         | Daily tracking                        |
| Waste Management   | Segregation guidance                  |
| Community          | Events and challenges                 |
| Green Points       | Points and badges                     |
| Society Admin      | Residents and initiatives             |
| Platform Admin     | Society and admin management          |
| Analytics          | Activity and participation statistics |

## **5. Backend module structure**

We'll organize the backend into independent modules within one application.

| Module        | Responsibility                    |
| ------------- | --------------------------------- |
| Auth          | Login, registration, JWT          |
| Users         | User profiles and roles           |
| Societies     | Society management                |
| Memberships   | Joining and approval              |
| Habits        | Predefined eco activities         |
| Submissions   | Activity submissions and evidence |
| Verification  | Admin approval                    |
| Challenges    | Community participation           |
| Events        | Community events                  |
| Points        | Points transactions               |
| Badges        | Recognition                       |
| Waste         | Segregation information           |
| Notifications | In-app and email                  |
| Analytics     | Reports and statistics            |

## **6. Database blueprint**

These are our proposed MongoDB collections.

| Collection              | Stores                                             |
| ----------------------- | -------------------------------------------------- |
| users                   | User accounts, roles and profiles                  |
| societies               | Society information                                |
| memberships             | Resident-society relationships and approval status |
| habits                  | Predefined eco habits                              |
| activitySubmissions     | Resident activity records                          |
| events                  | Community events                                   |
| challenges              | Community challenges                               |
| challengeParticipations | Resident participation                             |
| pointTransactions       | Earned and adjusted points                         |
| badges                  | Badge definitions                                  |
| userBadges              | Resident achievements                              |
| notifications           | In-app notifications                               |
| auditLogs               | Important administrative actions                   |

Important database principles:

- Every society-specific record must carry the appropriate `societyId`.
- Membership status and account status remain separate.
- Points must be recorded as transactions, not just a number updated without history.
- Unique constraints and idempotency checks will prevent duplicate awards.
- Admin actions must be auditable.

## **7. Security architecture**

Mandatory from the beginning

1. Authentication using JWT.
2. Password hashing.
3. Role-Based Access Control (RBAC).
4. Society-level data isolation.
5. Backend route authorization.
6. Input validation and sanitization.
7. Secure image upload validation.
8. Rate limiting on sensitive endpoints.
9. Audit logging.
10. Secure environment variable management.

**Critical rule:** A resident from Society A must never be able to access private records belonging to Society B by manipulating an API request.

## **8. Two-developer collaboration structure**

Since your team has two developers, we'll maintain a clear division of responsibilities.

**Developer 1 — Frontend**

Your responsibility

- React + Vite setup.
- UI/UX and design system.
- Public website.
- Resident dashboard.
- Society Admin dashboard.
- Platform Admin dashboard.
- API integration.
- Frontend testing and responsiveness.

  **Developer 2 — Backend**

  Teammate
- Node.js + Express setup.
- MongoDB and Mongoose.
- Authentication and authorization.
- REST APIs.
- Business logic.
- Points and verification system.
- Notifications.
- Backend testing and security.

**Shared responsibilities:** API contracts, GitHub collaboration, integration testing, code reviews and deployment.

We'll define API request/response formats before integrating frontend and backend.

## **9. Visual identity and interactive experience**

EcoSaathi should feel professional, welcoming, modern and environmentally friendly.

[Aila Dashboard - Data visualization for Sustainability record by Simon Prusin for DK&A on Dribbble](https://images.openai.com/static-rsc-4/tnKdLF9rVBw7VXqya248xCapLoLrXzlzZhCy-OVxxWZOk17QBTYnndugqM-Ml2b7mQTjMFBQwrACUyUIXDie6Ece-tBfyQMFiZBL2TM4YNwgEUAraVRAe-QpoLNp1VW20ZFsiiao5TKZ47e3BXXDWVhdGnS8V-om1EuI_1w91Ls?purpose=inline)

**Visual direction**

Sage green, cream, white, natural textures and clean typography.

[AIMi - Your Wearable AI Friend](https://images.openai.com/static-rsc-4/nuUAz_MlUV1iQEGx_--hHGQJ9UBW_SDcCjYq40olOKhIxENHswI4XnQQz1DajkPJpzHqVJ4xCRzrzNdBUzx9LPqSc3L_0YrGNXWkRy8EXCoxSmEm9YQRBT_bxuvUTer3FSKVCmm2CKsGhBbjlO2VkjX13x5RNUYQleuBoGeqMBU?purpose=inline)

**Tara & Mitti**

Two friendly robot companions with expressive personalities.

Our visual principles:

- Mobile-first responsive design.
- Smooth transitions and micro-interactions.
- Accessible colors and typography.
- Hindi and English support where practical.
- Animations should never interfere with usability.

Tara and Mitti will have their own interactive experience in a later phase. The MVP will not depend on them.

## **10. Complete development roadmap — Phases 1–10**

This is the proposed implementation sequence after Phase 0.

| Phase | Development focus                                  |
| ----- | -------------------------------------------------- |
| 1     | Project setup and development environment          |
| 2     | Frontend architecture and design system            |
| 3     | Public website and responsive UI                   |
| 4     | Authentication and role-based dashboards           |
| 5     | Resident dashboard and eco-habit tracking          |
| 6     | Waste management and community modules             |
| 7     | Backend integration, verification and green points |
| 8     | Admin dashboards, notifications and analytics      |
| 9     | Testing, security and performance optimization     |
| 10    | Deployment, documentation and real-world pilot     |

After the core MVP, we'll extend the roadmap into dedicated AI, Data Science, Three.js, GSAP, GLSL and Tara & Mitti experience phases.

## **11. Development principles — permanently locked**

- Build a functional product before advanced animations.
- No unnecessary complexity or microservices.
- No AI dependency for core functionality.
- No invented environmental impact calculations.
- No insecure frontend-only permissions.
- No mixing unfinished experimental features into the MVP.
- Maintain clean GitHub commits and documentation.
- Every module must be tested before moving forward.


**Our next milestone:** Phase 1 — Actual Development Begins!

We'll turn the blueprint into a real application, with clean architecture, GitHub collaboration and step-by-step implementation. 🌱❤️