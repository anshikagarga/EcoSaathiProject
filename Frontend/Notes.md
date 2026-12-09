# 🌱 ECOSAATHI — REMAINING COMPLETE DEVELOPMENT ROADMAP

## Stage 6.2.1 → Phase 15 Completion

**Project:** ECOSAATHI — Nature-First Sustainability Platform  
**Tagline:** Explore Nature. Build Sustainable Habits. Create a Greener Future.  
**Starting Point:** Stage 6.2.1 — Manual Development  
**Final Destination:** Complete Product + 3D AI Nature Robot + Data Science + Production Deployment

---

# CURRENT PROJECT STATUS

### Existing implementation

- React + Vite frontend.
- Node.js + Express backend.
- React Router.
- Home page.
- Dashboard.
- Daily Habits functionality.
- Rewards page.
- Login and Register.
- JWT authentication foundation.
- MongoDB integration foundation.
- HabitsContext.
- Existing nature-focused design system.

### Existing functionality to preserve

- localStorage key: `ecosathi_daily_habits`
- Existing six habit IDs.
- 10 Green Points per completed habit.
- Existing Home page design.
- Existing authentication storage keys:
  - `ecosaathi_token`
  - `ecosaathi_user`
- Existing working routes and components.

### Important development rules

- Continue from the existing codebase.
- Do not create a new project.
- Inspect files before modifying them.
- Do not unnecessarily rewrite working features.
- Do not delete existing user data.
- Do not fabricate environmental impact statistics.
- Build one task at a time.
- Test every completed task.
- Update documentation and GitHub after milestones.

---

# PHASE 6 — FRONTEND PRODUCT DEVELOPMENT

## 6.2 — Daily Habits, Rewards and Navigation (Current Stage)

**Objective:** Complete the existing Daily Habits experience, improve Rewards and connect the main navigation.

### 6.2.1 — Existing Codebase Inspection

- Inspect DailyHabits.jsx.
- Inspect DailyHabits.css.
- Understand HabitsContext.
- Understand the existing habit data structure.
- Understand localStorage operations.
- Understand Green Points calculations.
- Identify reusable components.
- Identify missing functionality.
- Document existing issues.

### 6.2.2 — Dedicated Daily Habits Page

- Connect existing DailyHabits component to `/daily-habits`.
- Reuse the existing habit tracker.
- Avoid creating a duplicate tracker.
- Maintain the existing Home page functionality.
- Ensure both pages use the same habit data.
- Implement page-level layout.
- Add suitable page heading and introduction.
- Add responsive design.

### 6.2.3 — Habit Analytics

- Display completed activities.
- Display total Green Points.
- Display daily progress.
- Calculate current streak.
- Calculate longest streak where supported by history.
- Implement weekly progress overview.
- Display impact statistics only when real data exists.
- Handle empty states.
- Handle unavailable analytics.
- Avoid duplicate calculations.

### 6.2.4 — Rewards Page Improvements

- Inspect existing Rewards implementation.
- Fix undefined CSS classes.
- Apply the existing design system.
- Display Green Points.
- Display current level.
- Display next-level progress.
- Display badges.
- Implement badge progress.
- Display earned achievements.
- Implement responsive layout.
- Display reward history only when transaction data exists.

### 6.2.5 — Navbar Improvements

- Add Dashboard navigation.
- Verify existing navigation links.
- Preserve the More menu.
- Improve active navigation states.
- Improve desktop navigation.
- Improve mobile navigation.
- Verify navigation accessibility.
- Do not modify authentication behaviour unnecessarily.

### 6.2.6 — Regression Testing

- Test Home page.
- Test Daily Habits page.
- Test habit completion.
- Test data consistency between pages.
- Test refresh persistence.
- Test Green Points.
- Test Rewards.
- Test Dashboard.
- Test desktop navigation.
- Test mobile navigation.
- Check console errors.

**Phase 6.2 Completion Criteria:**

- Daily Habits works on its dedicated route.
- Home and Daily Habits share the same data.
- Existing habit data remains intact.
- Rewards page is visually consistent.
- Navbar works on desktop and mobile.
- All existing features continue to work.

---

## 6.3 — Explore Nature

**Objective:** Build a rich educational nature exploration experience.

### 6.3.1 — Explore Nature Foundation

- Design Explore Nature landing page.
- Create nature category structure.
- Create reusable category cards.
- Design category navigation.
- Create nature content data structure.
- Add nature photographs.
- Add search functionality.
- Add category filters.

### 6.3.2 — Mountains

- Mountain introduction.
- Mountain formation.
- Types of mountains.
- Ecological importance.
- Mountain biodiversity.
- Environmental threats.
- Mountain conservation.
- Interesting facts.
- How users can help.

### 6.3.3 — Forests

- Forest introduction.
- Forest types.
- Forest ecosystems.
- Biodiversity.
- Importance of forests.
- Deforestation.
- Forest conservation.
- Reforestation.
- Sustainable practices.

### 6.3.4 — Rivers and Lakes

- River formation.
- Lake formation.
- Freshwater ecosystems.
- Water cycle.
- Importance of freshwater.
- Water pollution.
- Water conservation.
- River restoration.
- Interesting facts.

### 6.3.5 — Waterfalls and Valleys

- Waterfall formation.
- Types of waterfalls.
- Valley formation.
- Landscape ecosystems.
- Ecological importance.
- Environmental threats.
- Conservation methods.

### 6.3.6 — Oceans and Marine Life

- Ocean introduction.
- Ocean zones.
- Marine ecosystems.
- Coral reefs.
- Marine biodiversity.
- Ocean pollution.
- Plastic pollution.
- Ocean conservation.
- Marine protection.

### 6.3.7 — Wildlife and Biodiversity

- Wildlife introduction.
- Animal habitats.
- Biodiversity fundamentals.
- Endangered species.
- Food chains.
- Ecosystem balance.
- Habitat destruction.
- Wildlife conservation.

### 6.3.8 — Ecosystems and Environmental Education

- Ecosystem introduction.
- Producers and consumers.
- Decomposers.
- Food webs.
- Ecological balance.
- Climate and ecosystems.
- Human environmental impact.
- Conservation practices.

### 6.3.9 — Nature Exploration Functionality

- Individual category pages.
- Dynamic nature detail pages.
- Search.
- Filters.
- Favourite nature places.
- Bookmark functionality.
- Related nature content.
- Related educational facts.
- Responsive image galleries.

**Suggested Routes:**

- `/explore-nature`
- `/explore-nature/mountains`
- `/explore-nature/forests`
- `/explore-nature/rivers`
- `/explore-nature/oceans`
- `/explore-nature/wildlife`

**Completion Criteria:**

Users can explore nature categories, understand environmental importance and learn how to contribute to conservation.

---

## 6.4 — Dashboard Enhancement

**Objective:** Create a personalised sustainability dashboard.

### 6.4.1 — Dashboard Overview

- Personalised welcome.
- Today's progress.
- Completed habits.
- Total Green Points.
- Current streak.
- Weekly progress.
- Recent activities.

### 6.4.2 — Nature Progress

- Nature categories explored.
- Favourite nature places.
- Educational content completed.
- Nature exploration history.

### 6.4.3 — Sustainability Insights

- Habit consistency.
- Weekly progress.
- Monthly progress.
- Personal improvement.
- Recommended actions.
- Relevant environmental insights.

### 6.4.4 — Dashboard Visualisation

- Summary cards.
- Progress indicators.
- Weekly charts.
- Monthly charts.
- Recent activity list.
- Empty states.
- Responsive layout.

**Completion Criteria:** Dashboard displays accurate user-specific information using available data.

---

## 6.5 — Features, About and Contact

**Objective:** Complete the informational pages of EcoSaathi.

### 6.5.1 — Features Page

- Introduce EcoSaathi features.
- Explore Nature introduction.
- Daily Habits introduction.
- Rewards introduction.
- Community introduction.
- AI Robot introduction.
- Explain platform benefits.
- Add navigation links.

### 6.5.2 — About Page

- EcoSaathi mission.
- Product vision.
- Environmental motivation.
- Sustainability goals.
- Platform objectives.
- Future vision.

### 6.5.3 — Contact Page

- Contact form.
- Name validation.
- Email validation.
- Subject.
- Message.
- Submission handling.
- Success message.
- Error handling.
- Backend integration where appropriate.

**Completion Criteria:** All informational pages work, are responsive and follow the common design system.

---

# PHASE 7 — MY PROFILE AND PERSONAL ANALYTICS

**Objective:** Allow users to understand and manage their sustainability journey.

## 7.1 — Profile Foundation

### 7.1.1 — Profile Page

- Create `/profile`.
- Design profile layout.
- Display user information.
- Display profile image.
- Display account details.
- Display membership information where applicable.

### 7.1.2 — Profile Editing

- Edit name.
- Edit profile information.
- Update profile image.
- Form validation.
- Save changes.
- Handle errors.
- Show success feedback.

## 7.2 — Sustainability Statistics

### 7.2.1 — Habit Statistics

- Total completed activities.
- Daily completion.
- Weekly completion.
- Monthly completion.
- Current streak.
- Longest streak.

### 7.2.2 — Rewards Statistics

- Total Green Points.
- Current level.
- Earned badges.
- Pending achievements.
- Reward progress.

### 7.2.3 — Nature Statistics

- Explored categories.
- Completed educational activities.
- Favourite destinations.
- Saved nature content.

## 7.3 — Personal Analytics

### 7.3.1 — Chart Implementation

- Daily activity chart.
- Weekly progress chart.
- Monthly activity chart.
- Green Points chart.
- Habit completion trends.

### 7.3.2 — Activity History

- Habit completion history.
- Reward history.
- Nature exploration history.
- Achievement history.
- Activity filters.

### 7.3.3 — Profile Settings

- Account settings.
- Privacy settings.
- Notification preferences.
- Password settings.
- Account deletion request.

**Phase 7 Completion Criteria:**

- Profile information works.
- Users can update their details.
- Personal statistics are accurate.
- Analytics use actual user data.
- Profile data is protected.

---

# PHASE 8 — COMMUNITY AND SOCIAL FEATURES

**Objective:** Build a sustainability-focused community where users can share experiences and work together.

## 8.1 — Community Foundation

### 8.1.1 — Community Landing Page

- Create Community page.
- Design community introduction.
- Display community highlights.
- Display popular communities.
- Display community statistics when available.

### 8.1.2 — Community Creation

- Create public community.
- Create private community.
- Community name.
- Community description.
- Community image.
- Community rules.
- Community owner.
- Community settings.

### 8.1.3 — Community Membership

- Join community.
- Leave community.
- Member list.
- Membership status.
- Join requests for private communities.
- Member permissions.

## 8.2 — Community Feed

### 8.2.1 — Posts

- Create posts.
- Edit own posts.
- Delete own posts.
- Display posts.
- Add images where supported.
- Display author details.
- Display timestamps.

### 8.2.2 — Interactions

- Like posts.
- Unlike posts.
- Comment.
- Edit own comments.
- Delete own comments.
- Display comment count.

### 8.2.3 — Activity Sharing

- Share completed habits.
- Share Green Points achievements.
- Share nature experiences.
- Share environmental activities.
- Share community milestones.

## 8.3 — Community Challenges

### 8.3.1 — Challenge Creation

- Create sustainability challenges.
- Define challenge duration.
- Define participation rules.
- Set measurable goals.
- Add challenge descriptions.

### 8.3.2 — Challenge Participation

- Join challenges.
- Track progress.
- Complete activities.
- Display challenge progress.
- Display participants.

### 8.3.3 — Community Leaderboard

- Community rankings.
- User contributions.
- Challenge progress.
- Achievement recognition.

## 8.4 — Moderation and Notifications

### 8.4.1 — Moderation

- Report posts.
- Report comments.
- Report communities.
- Content moderation.
- Admin review.
- Restrict abusive content.

### 8.4.2 — Notifications

- Community invitations.
- Join requests.
- Likes.
- Comments.
- Challenge updates.
- Achievement notifications.

**Phase 8 Completion Criteria:**

Users can create or join communities, share sustainability experiences, participate in challenges and interact safely.

---

# PHASE 9 — AUTHENTICATION AND ACCOUNT MANAGEMENT

**Objective:** Build secure and reliable user account management.

## 9.1 — Authentication Foundation

### 9.1.1 — Registration

- Verify existing registration flow.
- Validate user inputs.
- Check duplicate email.
- Hash passwords.
- Store user details.
- Return appropriate API responses.

### 9.1.2 — Login

- Verify login credentials.
- Validate password.
- Generate JWT.
- Store authentication state.
- Handle incorrect credentials.
- Handle expired tokens.

### 9.1.3 — Logout

- Clear authentication state.
- Remove stored token.
- Clear user session.
- Redirect appropriately.

## 9.2 — Protected Application

### 9.2.1 — Protected Routes

- Create authentication guard.
- Restrict protected pages.
- Redirect logged-out users.
- Preserve intended navigation where appropriate.

### 9.2.2 — Authenticated Navbar

- Display Login/Register when logged out.
- Display account menu when logged in.
- Display Profile.
- Display Dashboard.
- Add Logout.
- Verify mobile navigation.

### 9.2.3 — Role and Permission Management

- Define user roles if required.
- Define role permissions.
- Protect administrative actions.
- Validate permissions on backend.

## 9.3 — Account Security

### 9.3.1 — Password Management

- Password validation.
- Password update.
- Forgot password.
- Password reset.
- Secure reset tokens.

### 9.3.2 — Session Management

- Token expiration.
- Invalid token handling.
- Session validation.
- Secure logout.
- Unauthorized request handling.

### 9.3.3 — Account Management

- Edit account.
- Delete account.
- Data access permissions.
- Account recovery procedures.

**Phase 9 Completion Criteria:**

Authentication works correctly, private routes are protected and user-specific data cannot be accessed by other users.

---

# PHASE 10 — BACKEND ENGINEERING

**Objective:** Transform the existing Express backend into a structured EcoSaathi backend.

## 10.1 — Backend Audit and Architecture

### 10.1.1 — Existing Backend Inspection

- Inspect server.js.
- Inspect app.js.
- Inspect database configuration.
- Inspect routes.
- Inspect controllers.
- Inspect models.
- Inspect middleware.
- Identify legacy functionality.
- Identify duplicate logic.
- Identify security issues.

### 10.1.2 — Backend Structure

- Organise routes.
- Organise controllers.
- Organise services.
- Organise models.
- Organise validators.
- Organise middleware.
- Organise utility functions.

### 10.1.3 — API Standards

- Define API response format.
- Define error response format.
- Configure status codes.
- Implement request validation.
- Implement central error handling.
- Implement API versioning where appropriate.

## 10.2 — Core APIs

### 10.2.1 — User APIs

- Registration API.
- Login API.
- Logout/session handling.
- Profile API.
- Profile update API.

### 10.2.2 — Habit APIs

- Get habits.
- Get user activities.
- Complete habit.
- Update activity.
- Remove activity.
- Get weekly progress.
- Get monthly progress.

### 10.2.3 — Rewards APIs

- Get Green Points.
- Get user level.
- Get earned badges.
- Get reward history.
- Award points using validated rules.
- Prevent duplicate point awards.

### 10.2.4 — Nature APIs

- Get nature categories.
- Get nature places.
- Get nature details.
- Search nature content.
- Get favourites.
- Add favourite.
- Remove favourite.

### 10.2.5 — Community APIs

- Create community.
- Get communities.
- Join community.
- Leave community.
- Create post.
- Get feed.
- Like post.
- Comment.
- Report content.

### 10.2.6 — Analytics APIs

- User habit analytics.
- Reward analytics.
- Nature exploration analytics.
- Community participation analytics.
- Dashboard summary.

## 10.3 — Backend Reliability

### 10.3.1 — Validation

- Validate request bodies.
- Validate route parameters.
- Validate query parameters.
- Sanitize inputs.
- Handle invalid data.

### 10.3.2 — Error Handling

- Centralised error middleware.
- Database errors.
- Authentication errors.
- Validation errors.
- Server errors.
- Structured error responses.

### 10.3.3 — API Security

- Authentication middleware.
- Authorization middleware.
- Rate limiting.
- CORS configuration.
- Secure headers.
- Input sanitisation.
- Secret management.

### 10.3.4 — API Testing

- Test successful responses.
- Test invalid requests.
- Test unauthorized requests.
- Test database failures.
- Test edge cases.
- Document API endpoints.

**Phase 10 Completion Criteria:**

The backend provides structured, validated and secure APIs for the main EcoSaathi features.

---

# PHASE 11 — DATABASE ENGINEERING

**Objective:** Build a permanent, scalable and user-specific data layer.

## 11.1 — MongoDB Foundation

### 11.1.1 — Database Setup

- Configure MongoDB Atlas.
- Configure environment variables.
- Configure secure database access.
- Connect backend to database.
- Verify database connection.

### 11.1.2 — Mongoose Fundamentals

- Understand schemas.
- Understand models.
- Understand validation.
- Understand references.
- Understand population.
- Understand indexes.

## 11.2 — Database Modelling

### 11.2.1 — User Models

- User.
- UserProfile.
- UserSettings.

### 11.2.2 — Sustainability Models

- Habit.
- HabitActivity.
- PointTransaction.
- Reward.
- Badge.

### 11.2.3 — Nature Models

- NatureCategory.
- NaturePlace.
- NatureArticle.
- Favorite.

### 11.2.4 — Community Models

- Community.
- CommunityMember.
- Post.
- Comment.
- Challenge.
- Notification.
- Report.

### 11.2.5 — AI Models

- Conversation, if persistence is required.
- ConversationMessage, if required.
- Feedback records, if required.

## 11.3 — Data Integrity

### 11.3.1 — Relationships

- User-to-activities.
- User-to-rewards.
- User-to-favourites.
- Community-to-members.
- Community-to-posts.
- Post-to-comments.

### 11.3.2 — Indexing

- User lookup indexes.
- Activity date indexes.
- Community indexes.
- Search indexes where appropriate.

### 11.3.3 — Data Protection

- User data isolation.
- Ownership validation.
- Access control.
- Data validation.
- Backup configuration.
- Recovery testing.

**Phase 11 Completion Criteria:**

EcoSaathi stores persistent user-specific information, and data remains correct across sessions and users.

---

# PHASE 12 — AI ENGINEERING AND NATURE ROBOT

**Objective:** Build an intelligent nature companion that helps users explore EcoSaathi, understand nature and develop sustainable habits.

---

## 12.1 — AI and Python Fundamentals

### 12.1.1 — Python Introduction

- Understand Python.
- Install Python.
- Configure Python environment.
- Understand interpreter.
- Understand pip.
- Create Python project.

### 12.1.2 — Python Core Concepts

- Variables.
- Data types.
- Operators.
- Conditional statements.
- Loops.
- Functions.
- Lists.
- Tuples.
- Sets.
- Dictionaries.
- String operations.

### 12.1.3 — Intermediate Python

- Object-oriented programming.
- Classes and objects.
- Inheritance.
- Encapsulation.
- Exception handling.
- File handling.
- Modules and packages.
- Virtual environments.

### 12.1.4 — Python APIs

- HTTP requests.
- JSON handling.
- REST APIs.
- FastAPI fundamentals.
- Request and response models.
- Connect Python services with Node.js.

**Completion Criteria:** Able to create basic Python programs and API services.

---

## 12.2 — AI and LLM Fundamentals

### 12.2.1 — AI Fundamentals

- Understand Artificial Intelligence.
- Understand Machine Learning.
- Understand Deep Learning.
- Understand Generative AI.
- Understand Large Language Models.
- Understand AI vs ML vs LLMs.

### 12.2.2 — LLM Concepts

- Understand tokens.
- Understand context windows.
- Understand model inference.
- Understand temperature.
- Understand model limitations.
- Understand hallucinations.

### 12.2.3 — Prompt Engineering

- System prompts.
- User prompts.
- Context instructions.
- Few-shot prompting.
- Structured output.
- Prompt evaluation.
- Prompt optimisation.

### 12.2.4 — LLM API Integration

- Explore suitable LLM providers.
- Configure API credentials.
- Send prompts.
- Receive responses.
- Handle API errors.
- Manage token usage.
- Implement request limits.
- Track API costs.

**Completion Criteria:** Able to integrate an LLM into a secure backend application.

---

# 12.3 — NATURE ROBOT: DESIGN AND CHARACTER DEVELOPMENT

**Objective:** Create a friendly, expressive and recognisable 3D robot mascot for EcoSaathi.

### 12.3.1 — Robot Concept

- Define robot personality.
- Define robot purpose.
- Decide visual identity.
- Select purple and white colour palette.
- Design robot proportions.
- Define facial expressions.
- Define interaction behaviour.
- Create character reference sheet.

### 12.3.2 — Robot Appearance

- Design head.
- Design body.
- Design eyes.
- Design face.
- Design arms.
- Design legs or floating base.
- Design accessories.
- Define materials and textures.

### 12.3.3 — Robot Expression States

- IDLE.
- GREETING.
- HAPPY.
- THINKING.
- TALKING.
- LISTENING.
- CONFUSED.
- SUCCESS.
- ERROR.
- GOODBYE.

### 12.3.4 — Robot Visual Prototype

- Create 2D prototype.
- Test different expressions.
- Select final character appearance.
- Prepare 3D modelling reference.

**Completion Criteria:** Final robot character design and expression requirements are documented.

---

# 12.4 — ROBOT 3D MODELLING WITH BLENDER

**Objective:** Create the robot's 3D model.

### 12.4.1 — Blender Fundamentals

- Install Blender.
- Understand Blender interface.
- Understand viewport controls.
- Understand object mode.
- Understand edit mode.
- Understand basic shapes.
- Understand mesh editing.

### 12.4.2 — Robot Modelling

- Create head.
- Create body.
- Create eyes.
- Create facial features.
- Create arms.
- Create legs or floating base.
- Join and organise components.

### 12.4.3 — Materials and Lighting

- Apply materials.
- Configure colours.
- Apply textures.
- Configure lighting.
- Configure camera.
- Render preview.

### 12.4.4 — Model Export

- Optimise geometry.
- Configure model scale.
- Prepare animation-ready model.
- Export GLB/GLTF.
- Test exported model.

**Completion Criteria:** Robot model is ready for web integration.

---

# 12.5 — THREE.JS AND REACT THREE FIBER

**Objective:** Display the 3D robot inside the React application.

### 12.5.1 — Three.js Fundamentals

- Understand scene.
- Understand camera.
- Understand renderer.
- Understand lighting.
- Understand materials.
- Understand geometry.
- Understand 3D coordinates.

### 12.5.2 — React Three Fiber

- Understand React Three Fiber.
- Configure Canvas.
- Load 3D models.
- Integrate Drei.
- Configure camera.
- Configure lighting.
- Position robot.
- Scale robot.

### 12.5.3 — Application Integration

- Create Robot component.
- Create RobotScene component.
- Add robot to assistant interface.
- Configure responsive layout.
- Handle model loading.
- Handle model errors.
- Optimise rendering.

**Completion Criteria:** 3D robot renders correctly inside EcoSaathi.

---

# 12.6 — ROBOT ANIMATION ENGINEERING

**Objective:** Make the robot expressive and interactive.

### 12.6.1 — Basic Animations

- Idle animation.
- Floating animation.
- Eye blinking.
- Looking around.
- Head movement.
- Greeting animation.
- Happy animation.
- Waving animation.

### 12.6.2 — Advanced Animations

- Thinking animation.
- Listening animation.
- Talking animation.
- Confused expression.
- Success animation.
- Error animation.
- Goodbye animation.

### 12.6.3 — Animation Control

- Define animation states.
- Create state transitions.
- Connect UI states to animations.
- Handle animation interruption.
- Smooth animation transitions.
- Prevent conflicting animations.

### 12.6.4 — Visual Effects

- Glow effects.
- Particle effects.
- Nature-themed effects.
- Background effects.
- Interactive feedback.

### 12.6.5 — Animation Optimisation

- Reduce unnecessary rendering.
- Optimise model complexity.
- Optimise animation performance.
- Test mobile devices.

**Learning:** Animation mixers, GSAP, keyframes, interpolation, animation state machines, basic shaders.

**Completion Criteria:** Robot responds visually to different application states.

---

# 12.7 — NATURE ROBOT: USER INTERACTION

**Objective:** Build the robot's chat and interaction experience.

### 12.7.1 — Assistant Interface

- Floating assistant button.
- Open chat panel.
- Close chat panel.
- Robot introduction.
- Welcome message.
- Quick question suggestions.
- Chat history interface.

### 12.7.2 — Chat Functionality

- Message input.
- Send message.
- Display user message.
- Display assistant message.
- Loading indicator.
- Typing indicator.
- Error message.
- Retry functionality.
- Conversation reset.

### 12.7.3 — Robot Behaviour

- Greet new visitors.
- Explain EcoSaathi.
- Guide website navigation.
- Respond to user interaction.
- React to messages.
- Display appropriate expressions.

### 12.7.4 — Responsive Experience

- Desktop layout.
- Tablet layout.
- Mobile layout.
- Keyboard accessibility.
- Screen-reader support where applicable.

**Completion Criteria:** Robot interface works independently of AI integration.

---

# 12.8 — RULE-BASED NATURE ASSISTANT

**Objective:** Build an initial working assistant before connecting an LLM.

### 12.8.1 — Basic Knowledge

- EcoSaathi introduction.
- Website navigation.
- Explore Nature information.
- Daily Habits information.
- Rewards explanation.
- Community guidance.
- Frequently asked questions.

### 12.8.2 — Intent Handling

- Identify common questions.
- Match keywords.
- Handle navigation requests.
- Handle habit questions.
- Handle nature questions.
- Handle unsupported queries.

### 12.8.3 — Response Management

- Create predefined responses.
- Create fallback responses.
- Handle unclear questions.
- Handle empty messages.
- Test response accuracy.

**Completion Criteria:** A functional rule-based assistant can guide users around EcoSaathi.

---

# 12.9 — AI-POWERED NATURE ASSISTANT

**Objective:** Transform the rule-based assistant into an intelligent conversational assistant.

### 12.9.1 — Assistant Architecture

- Define assistant requirements.
- Define assistant capabilities.
- Design backend architecture.
- Design conversation flow.
- Define data access boundaries.
- Define privacy requirements.

### 12.9.2 — Nature Assistance

- Answer nature questions.
- Explain ecosystems.
- Explain biodiversity.
- Explain conservation.
- Explain environmental threats.
- Suggest sustainable habits.
- Answer EcoSaathi FAQs.
- Guide website navigation.

### 12.9.3 — Context Management

- Maintain conversation history.
- Manage conversation sessions.
- Handle context limits.
- Implement conversation reset.
- Protect personal information.

### 12.9.4 — Personalised Assistance

- Understand user habit progress.
- Suggest relevant habits.
- Explain reward progress.
- Suggest nature content.
- Provide activity guidance.

### 12.9.5 — AI Testing

- Test nature questions.
- Test sustainability questions.
- Test unknown questions.
- Test long conversations.
- Test unsupported queries.
- Evaluate response quality.

**Completion Criteria:** Nature Robot can answer relevant questions and guide users using the LLM integration.

---

# 12.10 — EMBEDDINGS, VECTOR DATABASE AND RAG

**Objective:** Give the Nature Robot reliable access to EcoSaathi's verified knowledge.

### 12.10.1 — Embeddings

- Understand embeddings.
- Understand vector representations.
- Understand semantic similarity.
- Understand cosine similarity.
- Generate text embeddings.
- Understand embedding dimensions.

### 12.10.2 — Nature Knowledge Base

- Collect trusted educational sources.
- Prepare nature articles.
- Prepare FAQs.
- Prepare sustainability guides.
- Clean source documents.
- Record source information.

### 12.10.3 — Document Processing

- Understand document ingestion.
- Split documents into chunks.
- Generate embeddings.
- Store metadata.
- Prepare retrieval documents.

### 12.10.4 — Vector Database

- Understand vector databases.
- Explore suitable vector stores.
- Store embeddings.
- Configure vector indexes.
- Perform similarity searches.
- Apply metadata filtering.

### 12.10.5 — RAG Pipeline

- Receive user query.
- Generate query embedding.
- Retrieve relevant documents.
- Rank retrieved information.
- Construct context.
- Send context to LLM.
- Generate grounded responses.
- Display sources where possible.

### 12.10.6 — RAG Evaluation

- Test retrieval relevance.
- Test answer accuracy.
- Test missing information.
- Test unsupported questions.
- Improve chunking.
- Improve retrieval quality.
- Reduce hallucinations.

**Completion Criteria:** Robot can answer nature and sustainability questions using its verified knowledge base.

---

# 12.11 — AI SAFETY AND PRODUCTION INTEGRATION

**Objective:** Make the assistant secure and reliable.

- Protect API credentials.
- Use backend API calls.
- Validate user inputs.
- Apply request limits.
- Handle API failures.
- Validate responses.
- Prevent prompt injection where possible.
- Protect user information.
- Define conversation retention rules.
- Monitor API costs.
- Evaluate response quality.
- Test model failures.
- Optimise response latency.

### Final Robot Integration

- Integrate on Home.
- Integrate on Dashboard.
- Make assistant globally accessible where appropriate.
- Connect robot animations with chat states.
- Connect AI responses with interface.
- Optimise 3D loading.
- Test mobile performance.
- Test accessibility.
- Complete final visual polish.

**Phase 12 Completion Criteria:**

- 3D robot works.
- Animations work.
- Chat interface works.
- AI integration works.
- RAG knowledge retrieval works.
- Assistant provides useful nature-related guidance.
- Security and privacy controls are implemented.

**Phase 12 Final Outcome:** EcoSaathi has an intelligent, interactive 3D Nature Robot Assistant.

---

# PHASE 13 — DATA SCIENCE AND ENVIRONMENTAL ANALYTICS

**Objective:** Use real environmental information and user activity data to generate meaningful sustainability insights.

## 13.1 — Python for Data Science

### 13.1.1 — Python Fundamentals

- Python syntax.
- Variables.
- Data types.
- Conditions.
- Loops.
- Functions.
- Collections.
- File handling.
- Modules.
- Exception handling.

### 13.1.2 — NumPy

- Understand arrays.
- Array creation.
- Array indexing.
- Array slicing.
- Array operations.
- Mathematical operations.
- Statistical operations.

### 13.1.3 — Pandas

- Understand Series.
- Understand DataFrames.
- Read CSV files.
- Read JSON data.
- Select data.
- Filter data.
- Sort data.
- Group data.
- Aggregate data.

## 13.2 — Statistics and Probability

### 13.2.1 — Descriptive Statistics

- Mean.
- Median.
- Mode.
- Range.
- Variance.
- Standard deviation.
- Percentiles.
- Quartiles.

### 13.2.2 — Probability

- Probability fundamentals.
- Conditional probability.
- Independent events.
- Probability distributions.
- Expected value.

### 13.2.3 — Statistical Analysis

- Correlation.
- Covariance.
- Sampling.
- Hypothesis testing.
- Confidence intervals.
- Statistical interpretation.

## 13.3 — Environmental Data Collection

### 13.3.1 — Dataset Research

- Research environmental datasets.
- Identify reliable sources.
- Understand dataset licences.
- Identify available variables.
- Document data limitations.

### 13.3.2 — Environmental Data

- Air quality data.
- Weather data.
- Temperature data.
- Rainfall data.
- Forest cover data.
- Biodiversity datasets.
- Waste-related datasets.
- Water quality datasets where available.

### 13.3.3 — Data Cleaning

- Handle missing values.
- Remove duplicates.
- Fix incorrect data types.
- Standardise formats.
- Detect outliers.
- Validate data quality.

## 13.4 — Exploratory Data Analysis

### 13.4.1 — EDA Fundamentals

- Understand dataset structure.
- Identify patterns.
- Identify trends.
- Identify anomalies.
- Form analytical questions.

### 13.4.2 — EcoSaathi Analysis

- Habit completion trends.
- Daily activity trends.
- Weekly participation.
- Monthly participation.
- Community engagement.
- Nature exploration trends.
- Environmental data trends.

### 13.4.3 — EDA Documentation

- Document observations.
- Prepare analytical summaries.
- Create charts.
- Record limitations.
- Prepare insights.

## 13.5 — Data Visualisation

### 13.5.1 — Matplotlib

- Line charts.
- Bar charts.
- Histograms.
- Scatter plots.
- Labels and legends.
- Chart customisation.

### 13.5.2 — Seaborn

- Distribution plots.
- Box plots.
- Heatmaps.
- Correlation visualisation.
- Category comparisons.

### 13.5.3 — Interactive Dashboards

- Habit progress visualisation.
- Environmental trends.
- Community participation.
- Nature exploration statistics.
- Monthly comparisons.

## 13.6 — Machine Learning Fundamentals

### 13.6.1 — ML Introduction

- Understand Machine Learning.
- Understand ML workflow.
- Supervised learning.
- Unsupervised learning.
- Reinforcement learning overview.

### 13.6.2 — Supervised Learning

- Classification.
- Regression.
- Training datasets.
- Testing datasets.
- Features and labels.
- Feature engineering.

### 13.6.3 — Unsupervised Learning

- Clustering.
- K-Means.
- Pattern discovery.
- User segmentation where appropriate.

### 13.6.4 — Model Training

- Scikit-learn.
- Train-test split.
- Model fitting.
- Model prediction.
- Model evaluation.
- Cross-validation.
- Overfitting.
- Underfitting.
- Hyperparameter tuning.

### 13.6.5 — Model Evaluation

- Accuracy.
- Precision.
- Recall.
- F1-score.
- Confusion matrix.
- MAE.
- MSE.
- RMSE.
- Metric selection.

## 13.7 — EcoSaathi ML Applications

### 13.7.1 — Habit Consistency Analysis

- Analyse habit history.
- Identify completion patterns.
- Identify activity consistency.
- Explore habit completion prediction.
- Evaluate model performance.

### 13.7.2 — Personalised Habit Recommendations

- Analyse available activity data.
- Identify suitable features.
- Develop recommendation baseline.
- Explore ML recommendations.
- Evaluate recommendation relevance.

### 13.7.3 — Environmental Trend Analysis

- Analyse environmental datasets.
- Identify trends.
- Compare locations where data supports it.
- Visualise trends.
- Document uncertainty.

### 13.7.4 — Community Participation Analysis

- Analyse participation patterns.
- Analyse challenge completion.
- Identify engagement trends.
- Evaluate possible recommendations.

### 13.7.5 — Model Evaluation

- Compare models.
- Evaluate predictions.
- Document limitations.
- Avoid unsupported claims.
- Monitor prediction quality.

## 13.8 — Environmental Impact Analytics

### 13.8.1 — Impact Methodology

- Research credible impact methodologies.
- Identify required input data.
- Define calculation assumptions.
- Document units.
- Distinguish measured and estimated values.

### 13.8.2 — Impact Calculation

- Define activity-based estimates.
- Validate formulas.
- Implement backend calculations.
- Display estimation assumptions.
- Handle missing information.
- Test calculation accuracy.

### 13.8.3 — Environmental Dashboard

- Sustainability progress.
- Estimated impact.
- Environmental trends.
- Community contributions.
- Data source information.
- Date and category filters.

## 13.9 — Data Science Integration

### 13.9.1 — Python Service Architecture

- Create Python service.
- Organise analysis modules.
- Organise preprocessing.
- Organise models.
- Configure dependencies.

### 13.9.2 — Backend Integration

- Create analytics APIs.
- Connect Python and Node.js.
- Validate request data.
- Validate response data.
- Secure endpoints.

### 13.9.3 — Model Deployment

- Save trained models.
- Load models for inference.
- Create prediction endpoints.
- Connect frontend.
- Handle model errors.
- Monitor model performance.

### 13.9.4 — Monitoring

- Monitor data quality.
- Monitor prediction quality.
- Identify model drift.
- Retrain models when justified.
- Optimise API performance.

**Phase 13 Completion Criteria:**

- Environmental datasets are processed.
- Data analysis is documented.
- Visualisations work.
- Selected ML models are evaluated.
- Analytics are integrated into EcoSaathi.
- Estimates and measured data are clearly distinguished.

---

# PHASE 14 — TESTING, SECURITY AND SYSTEM OPTIMISATION

**Objective:** Make EcoSaathi reliable, secure, accessible and production-ready.

## 14.1 — Frontend Testing

### 14.1.1 — Component Testing

- Test reusable components.
- Test buttons.
- Test forms.
- Test cards.
- Test modals.
- Test navigation.

### 14.1.2 — Page Testing

- Home.
- Dashboard.
- Explore Nature.
- Daily Habits.
- Rewards.
- My Profile.
- Community.
- Features.
- About.
- Contact.
- Login.
- Register.

### 14.1.3 — UI Testing

- Desktop layouts.
- Tablet layouts.
- Mobile layouts.
- Responsive images.
- Responsive navigation.
- Empty states.
- Loading states.
- Error states.

## 14.2 — Backend Testing

### 14.2.1 — API Testing

- Authentication APIs.
- Habit APIs.
- Rewards APIs.
- Profile APIs.
- Nature APIs.
- Community APIs.
- Analytics APIs.
- AI APIs.

### 14.2.2 — Integration Testing

- Frontend-backend communication.
- Database operations.
- Authentication flow.
- User data isolation.
- Robot API integration.
- Analytics integration.

## 14.3 — Security Testing

### 14.3.1 — Authentication Security

- JWT validation.
- Password hashing.
- Token expiration.
- Protected routes.
- Authorization checks.

### 14.3.2 — API Security

- Input validation.
- Rate limiting.
- CORS.
- Secure headers.
- Secret management.
- Ownership validation.
- Access control.

### 14.3.3 — AI Security

- API key protection.
- Prompt injection testing.
- Input validation.
- Output validation.
- Privacy testing.
- Tool permission checks.

## 14.4 — Performance Optimisation

### 14.4.1 — Frontend

- Image optimisation.
- Lazy loading.
- Code splitting.
- Bundle analysis.
- Rendering optimisation.
- 3D model optimisation.

### 14.4.2 — Backend

- API response optimisation.
- Database query optimisation.
- Indexing.
- Caching where appropriate.
- Error handling.

### 14.4.3 — Reliability

- Logging.
- Health checks.
- Database failure handling.
- Graceful shutdown.
- Recovery procedures.

## 14.5 — Accessibility and SEO

- Semantic HTML.
- Keyboard navigation.
- Accessible forms.
- Image alt text.
- Colour contrast.
- Page titles.
- Meta descriptions.
- Sitemap.
- Robots.txt.
- Open Graph metadata.

**Phase 14 Completion Criteria:**

- Important features pass testing.
- Security checks are complete.
- Performance issues are addressed.
- Accessibility is reviewed.
- Production blockers are resolved.

---

# PHASE 15 — DEVOPS AND PRODUCTION DEPLOYMENT

**Objective:** Deploy EcoSaathi frontend, backend and database and maintain production reliability.

## 15.1 — Git and GitHub

### 15.1.1 — Repository Management

- Understand Git branches.
- Understand commits.
- Understand pull and push.
- Organise repository.
- Clean unused files.
- Maintain meaningful commit history.

### 15.1.2 — Documentation

- Create professional README.
- Document project setup.
- Document features.
- Document technologies.
- Document architecture.
- Document API endpoints.
- Document environment variables.
- Document deployment steps.

## 15.2 — CI/CD

### 15.2.1 — GitHub Actions Fundamentals

- Understand automated workflows.
- Understand workflow files.
- Understand triggers.
- Understand jobs and steps.
- Understand environment variables.
- Understand workflow logs.

### 15.2.2 — Build and Test Workflows

- Configure frontend build.
- Configure backend checks.
- Run tests automatically.
- Handle build failures.
- Verify successful builds.

### 15.2.3 — Deployment Workflows

- Configure deployment triggers.
- Configure frontend deployment.
- Configure backend deployment.
- Understand development and production environments.
- Verify deployment.
- Handle deployment failures.

### 15.2.4 — Environment Configuration

- Development environment.
- Production environment.
- Secure environment variables.
- GitHub Actions secrets.
- Separate development and production credentials.
- Verify production API URLs.

**Completion Criteria:** Application can build, test and deploy through suitable automated workflows.

## 15.3 — Cloud Fundamentals

### 15.3.1 — Cloud Computing

- Understand cloud computing.
- Understand IaaS.
- Understand PaaS.
- Understand SaaS.
- Understand cloud infrastructure.
- Understand regions and availability zones.
- Understand cloud security.

### 15.3.2 — Hosting Architecture

- Compare frontend hosting.
- Compare backend hosting.
- Understand managed databases.
- Understand serverless hosting.
- Understand traditional hosting.
- Evaluate Vercel and suitable backend hosting.
- Understand pricing and limitations.
- Select deployment architecture.

### 15.3.3 — AWS Fundamentals

- AWS introduction.
- Management Console.
- IAM fundamentals.
- EC2 fundamentals.
- S3 fundamentals.
- CloudWatch fundamentals.
- Security groups.
- Networking basics.
- Billing and cost management.

## 15.4 — Frontend Deployment

### 15.4.1 — Production Build

- Prepare React build.
- Understand build output.
- Configure environment variables.
- Configure production API URL.
- Verify build locally.

### 15.4.2 — Hosting

- Select frontend hosting.
- Deploy frontend.
- Configure SPA redirects.
- Verify all routes.
- Test responsive layouts.
- Verify production assets.

## 15.5 — Backend Deployment

### 15.5.1 — Production Preparation

- Prepare Express backend.
- Configure production environment.
- Configure production port.
- Configure CORS.
- Verify health endpoint.
- Verify API error handling.

### 15.5.2 — Hosting

- Select backend hosting.
- Deploy Express backend.
- Configure environment variables.
- Verify API endpoints.
- Inspect production logs.
- Test server connectivity.

## 15.6 — Database Deployment

### 15.6.1 — MongoDB Atlas

- Configure production database.
- Configure credentials.
- Configure secure network access.
- Connect production backend.
- Verify database operations.

### 15.6.2 — Database Reliability

- Configure backups.
- Understand recovery.
- Test restoration.
- Verify database access security.

## 15.7 — AI and Python Service Deployment

### 15.7.1 — AI Deployment

- Configure production AI credentials.
- Deploy AI service.
- Configure backend communication.
- Verify assistant responses.
- Monitor token usage.
- Handle model failures.

### 15.7.2 — Python Service Deployment

- Configure Python dependencies.
- Deploy analytics service.
- Configure production environment.
- Verify prediction endpoints.
- Monitor model service.

## 15.8 — Production Integration

- Connect frontend and backend.
- Configure allowed origins.
- Verify registration.
- Verify login.
- Verify logout.
- Verify habit tracking.
- Verify rewards.
- Verify profile.
- Verify community.
- Verify robot assistant.
- Verify analytics.
- Verify database persistence.
- Test error scenarios.

## 15.9 — Domain and HTTPS

- Understand domain names.
- Configure custom domain where appropriate.
- Configure DNS records.
- Configure HTTPS.
- Understand SSL/TLS.
- Verify secure communication.

## 15.10 — Monitoring and Reliability

### 15.10.1 — Logging

- Understand application logs.
- Understand server logs.
- Understand error logs.
- Implement structured logging.
- Understand log levels.
- Track API failures.

### 15.10.2 — Error Monitoring

- Track frontend errors.
- Track backend errors.
- Monitor failed requests.
- Configure alerts.
- Debug production issues.

### 15.10.3 — Performance Monitoring

- Monitor API response time.
- Monitor frontend loading.
- Monitor database queries.
- Identify slow endpoints.
- Identify resource usage issues.

### 15.10.4 — Uptime Monitoring

- Configure health endpoints.
- Monitor frontend availability.
- Monitor backend availability.
- Configure downtime alerts.

### 15.10.5 — Backup and Recovery

- Configure backup schedules.
- Understand recovery procedures.
- Test backup restoration.
- Document disaster recovery.

### 15.10.6 — Production Reliability

- Understand deployment rollback.
- Handle server failures.
- Handle database failures.
- Implement graceful shutdown.
- Document incident response.

**Phase 15 Completion Criteria:**

- EcoSaathi frontend is deployed.
- Backend is deployed.
- Production database is connected.
- AI and Python services work where deployed.
- HTTPS works.
- Core user workflows work in production.
- Monitoring and backup procedures are configured.

**Phase 15 Final Outcome:** Production-ready EcoSaathi platform.

---

# 16. NATURE ROBOT — FINAL STATE MACHINE

The robot must respond to application and conversation states.

| State | Expected Behaviour |
|---|---|
| IDLE | Floating and blinking |
| GREETING | Welcome animation |
| HAPPY | Smiling expression |
| THINKING | Thinking animation |
| LISTENING | Listening animation |
| TALKING | Speaking animation |
| CONFUSED | Confused expression |
| SUCCESS | Success animation |
| ERROR | Error feedback |
| GOODBYE | Farewell animation |

### State Integration Tasks

- Define robot states.
- Connect states with React.
- Connect chat events with states.
- Connect AI loading with THINKING.
- Connect AI responses with TALKING.
- Connect errors with ERROR.
- Connect successful actions with SUCCESS.
- Test transitions.
- Prevent conflicting animations.

---

# 17. DATA INTEGRITY, PRIVACY AND ETHICS

These rules apply throughout EcoSaathi development.

1. Use real data only when available and authorised.
2. Clearly label synthetic datasets.
3. Never present simulated results as actual environmental impact.
4. Clearly label estimated impact.
5. Protect user information.
6. Never expose private user data.
7. Validate all inputs.
8. Evaluate ML models before using predictions.
9. Document dataset limitations.
10. Protect AI API credentials.
11. Apply permissions to sensitive actions.
12. Use trusted sources for environmental knowledge.
13. Provide appropriate uncertainty information.
14. Follow applicable privacy and data protection requirements.

---

# 18. TARGET PROJECT ARCHITECTURE

Introduce folders progressively. Do not restructure the existing project unnecessarily.

EcoSathi/

├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── nature/
│   │   │   ├── habits/
│   │   │   ├── rewards/
│   │   │   ├── community/
│   │   │   └── robot/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── assets/
│   │   └── styles/
│   └── package.json
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── validators/
│   │   └── utils/
│   └── package.json
│
├── Robot/
│   ├── design/
│   ├── models/
│   ├── animations/
│   └── documentation/
│
├── AI-Services/
│   ├── assistant/
│   ├── knowledge-base/
│   ├── embeddings/
│   ├── rag/
│   └── requirements.txt
│
├── Data-Science/
│   ├── datasets/
│   ├── notebooks/
│   ├── preprocessing/
│   ├── analysis/
│   ├── visualizations/
│   ├── models/
│   └── requirements.txt
│
├── Docs/
│   ├── product/
│   ├── architecture/
│   ├── database/
│   ├── api/
│   ├── robot/
│   └── development-notes/
│
├── .github/
│   └── workflows/
│
├── README.md
└── .gitignore

---

# 19. FINAL DEVELOPMENT COMPLETION TRACKER

| Phase | Development Area | Status |
|---|---|---|
| 0 | Product Foundation | Planning established |
| 1 | UI/UX Design System | Started |
| 2 | Frontend Architecture | Started |
| 3 | Home and Dashboard | Existing implementation |
| 4 | Explore Nature | Pending |
| 5 | Daily Habits | Existing; verify improvements |
| 6 | Rewards and Frontend Completion | Stage 6.2 pending verification |
| 7 | My Profile and Analytics | Upcoming |
| 8 | Community | Upcoming |
| 9 | Authentication | Existing; improvements required |
| 10 | Backend Engineering | Existing; audit and refactor required |
| 11 | Database Engineering | Existing foundation; expansion required |
| 12 | AI Engineering and Nature Robot | Upcoming |
| 13 | Data Science and Environmental Analytics | Upcoming |
| 14 | Testing, Security and Optimisation | Upcoming |
| 15 | DevOps and Deployment | Upcoming |

---

# 20. TASK COMPLETION RULES

A task is complete only when:

- Feature requirements are understood.
- Required concepts are understood.
- Existing code is inspected.
- Implementation is complete.
- Code is reviewed.
- Errors are resolved.
- Browser or API testing is successful.
- Existing functionality still works.
- Responsive behaviour is verified.
- Data is persisted correctly.
- Security is considered.
- Documentation is updated.
- Git commit is created.

Do not mark a whole phase complete just because the code has been written. Verify the actual behaviour.

---

# 21. FINAL PRODUCT VISION

At the end of the complete roadmap, EcoSaathi should have:

- A professional multi-page sustainability platform.
- A nature education and exploration experience.
- Daily sustainable habit tracking.
- Green Points and rewards.
- Personal sustainability analytics.
- A community platform.
- Secure user accounts.
- Persistent user-specific data.
- Environmental analytics.
- AI-powered nature assistance.
- A custom 3D animated robot.
- RAG-based nature knowledge retrieval.
- Personalised sustainable habit recommendations.
- Data science and evaluated ML applications.
- Responsive and accessible interfaces.
- Production deployment.
- Monitoring and documentation.

**FINAL GOAL:**

ECOSAATHI — A creative, intelligent and interactive nature-first sustainability platform that helps people explore nature, build sustainable habits and contribute to a greener future.

🌱 Explore Nature. Build Sustainable Habits. Create a Greener Future.