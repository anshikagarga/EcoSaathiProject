# 🌱 ECOSAATHI — FRONTEND MASTERY & CODE UNDERSTANDING ROADMAP

**Project:** EcoSaathi  
**Track:** Frontend Development Mastery  
**Primary Technologies:** HTML, CSS, JavaScript, React.js  
**Additional Technologies:** React Router, Context API, REST APIs, Vite, Git, Browser DevTools

**Learning philosophy:**

Learn the concept → Research → Inspect existing code → Understand the logic → Practice independently → Modify existing code → Build independently → Test → Document.

---

# 1. WHAT I WANT TO ACHIEVE

My objective is not just to complete EcoSaathi.

I want to become capable of:

1. Understanding every important frontend file in my project.
2. Understanding why a particular component, function or CSS property is used.
3. Understanding how different files communicate with each other.
4. Identifying unnecessary code and improving existing code.
5. Writing HTML, CSS and JavaScript independently.
6. Building React components without depending completely on AI.
7. Understanding state management and data flow.
8. Creating animations and interactive interfaces.
9. Integrating APIs and handling responses.
10. Debugging frontend errors independently.
11. Understanding responsive design and accessibility.
12. Explaining my complete frontend architecture in technical interviews.

**End goal:** I should be able to open any frontend file, inspect it, understand its logic, identify improvements and confidently modify or recreate it.

---

# 2. THE SIX-STEP LEARNING SYSTEM

Every single development task must follow these six steps.

## STEP 1 — CONCEPTUAL LEARNING

Before touching existing code, study the concept.

Write notes answering:

- What is this concept?
- Why do developers use it?
- What problem does it solve?
- How does it work internally?
- What is its syntax?
- What are its alternatives?
- What are common mistakes?
- Where will I use it in EcoSaathi?

Example:

Before understanding `useState`, learn:
- What is state?
- Why does React need state?
- What is re-rendering?
- How does a state update affect the UI?
- What happens when normal variables change?
- Why can't we use ordinary variables for every UI update?

## STEP 2 — RESEARCH

Research the concept before implementation.

Preferred resources:

1. Official documentation.
2. MDN Web Docs.
3. React documentation.
4. Vite documentation.
5. Developer blogs and technical articles.
6. Practical examples and tutorials.

Research questions:

- Is this the recommended approach?
- Is there a simpler implementation?
- What are its limitations?
- What happens in real projects?
- What security or performance issues should I consider?

Maintain the source links in your notes.

## STEP 3 — EXISTING CODE INSPECTION

Open the relevant EcoSaathi files.

Inspect:

- Imports and exports.
- Component structure.
- Functions.
- Variables.
- Props.
- State.
- Event handlers.
- Conditional rendering.
- Loops and array methods.
- CSS class names.
- Dependencies.
- Related files.

Never assume that a component works in isolation.

Trace where it is imported, where it is rendered and what data it receives.

## STEP 4 — INDEPENDENT PRACTICE

Before modifying EcoSaathi, create a small separate example.

Example:

If learning React event handling:
- Create a small counter.
- Add increment and decrement buttons.
- Add reset functionality.
- Add conditional messages.

Do this without copying the original project code.

## STEP 5 — ECOSAATHI IMPLEMENTATION

Now identify improvements in the existing project.

Examples:

- Remove unnecessary duplication.
- Improve component structure.
- Improve responsive CSS.
- Add animations.
- Improve event handling.
- Improve accessibility.
- Improve reusable components.
- Optimize rendering.

Implement one logical change at a time.

## STEP 6 — TESTING AND DOCUMENTATION

After implementation:

- Check browser output.
- Check browser console.
- Test interactions.
- Test responsive layouts.
- Check other affected components.
- Check whether existing functionality still works.
- Document what changed and why.

Finally, explain the implementation without looking at AI-generated explanations.

---

# 3. PHASE 0 — COMPLETE FRONTEND PROJECT AUDIT

Before learning individual files, understand the complete project structure.

## 3.1 Inspect the folder structure

Explore:

- `index.html`
- `package.json`
- `vite.config.js`
- `src/main.jsx`
- `src/App.jsx`
- `src/pages/`
- `src/components/`
- `src/context/`
- `src/hooks/`
- `src/services/`
- `src/assets/`
- `src/styles/`
- `public/`

The actual folder names may differ. Inspect the existing project rather than creating folders just because they appear here.

## 3.2 Learn these concepts

- What is a project directory?
- What is source code?
- What is a dependency?
- What is a package manager?
- What is an entry point?
- What is a build tool?
- What is a development server?
- What is a module?
- What is a component hierarchy?

## 3.3 Inspect `package.json`

Understand:

- Project name.
- Project version.
- Dependencies.
- Development dependencies.
- Scripts.
- Build command.
- Development command.
- Lint command.

## 3.4 Create a frontend architecture diagram

Map:

Browser → HTML → React entry point → App → Routing → Pages → Components → State → Data → UI.

## 3.5 Practical tasks

- [ ] Identify every major frontend folder.
- [ ] Identify reusable components.
- [ ] Identify all pages.
- [ ] Identify global CSS.
- [ ] Identify shared contexts.
- [ ] Identify API service files.
- [ ] Identify external libraries.
- [ ] Draw the component hierarchy.
- [ ] Create a dependency map.

**Deliverable:** Complete EcoSaathi frontend file inventory and architecture diagram.

---

# 4. PHASE 1 — HTML MASTERY

Understand the structure behind every page.

## 4.1 HTML fundamentals

Study:

- HTML document structure.
- Elements and tags.
- Attributes.
- Headings.
- Paragraphs.
- Links.
- Buttons.
- Images.
- Lists.
- Tables.
- Forms.
- Input elements.
- Labels.
- Semantic HTML.

## 4.2 Semantic HTML

Understand:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `aside`
- `footer`
- `figure`
- `figcaption`

Learn why semantic elements are preferable to using `div` everywhere.

## 4.3 Accessibility fundamentals

Study:

- `alt`
- `aria-label`
- `aria-labelledby`
- `aria-hidden`
- Keyboard accessibility.
- Accessible buttons.
- Accessible forms.

## 4.4 EcoSaathi inspection

Inspect:

- Every page's HTML structure inside JSX.
- Navbar markup.
- Hero section.
- Feature cards.
- Buttons.
- Forms.
- Image elements.
- Footer.

## 4.5 Practical changes

- Improve semantic structure.
- Fix missing image alt text.
- Replace inappropriate clickable elements.
- Improve heading hierarchy.
- Improve accessible labels.

**Independent challenge:** Create a complete responsive HTML page without React.

---

# 5. PHASE 2 — CSS DEEP UNDERSTANDING

CSS is not just about making websites look beautiful. Understand how the browser calculates layout and styles.

## 5.1 CSS fundamentals

Study:

- Inline CSS.
- Internal CSS.
- External CSS.
- Selectors.
- Classes and IDs.
- Specificity.
- Inheritance.
- Cascade.
- CSS variables.
- Units.
- Colors.
- Typography.

## 5.2 Box model

Understand:

- Content.
- Padding.
- Border.
- Margin.
- `box-sizing`.
- Width and height.
- Min-width and max-width.

Practice by inspecting the box model in browser DevTools.

## 5.3 Layout systems

Study deeply:

**Flexbox**
- `display: flex`
- `flex-direction`
- `justify-content`
- `align-items`
- `flex-wrap`
- `flex`
- `gap`
- `align-self`

**CSS Grid**
- Grid container.
- Grid items.
- Columns.
- Rows.
- `grid-template-columns`.
- `grid-template-rows`.
- `repeat()`.
- `minmax()`.
- `auto-fit`.
- `auto-fill`.

**Positioning**
- Static.
- Relative.
- Absolute.
- Fixed.
- Sticky.
- Stacking context.
- `z-index`.

## 5.4 Responsive design

Study:

- Media queries.
- Mobile-first design.
- Fluid layouts.
- `clamp()`.
- `min()`.
- `max()`.
- `calc()`.
- Responsive typography.
- Responsive images.
- Breakpoints.

## 5.5 Advanced CSS

Study:

- Pseudo-classes.
- Pseudo-elements.
- Transitions.
- Transforms.
- Keyframes.
- Gradients.
- Filters.
- Shadows.
- Backdrop filters.
- Glassmorphism.
- CSS animations.
- Reduced motion.

## 5.6 EcoSaathi CSS inspection

Inspect every CSS file and identify:

- Which component it styles.
- Which classes are used.
- Which classes are unused.
- Which properties control layout.
- Which variables come from global CSS.
- Which media queries affect mobile.
- Which selectors override other styles.

## 5.7 Practical improvements

- Improve existing card layouts.
- Fix spacing inconsistencies.
- Improve mobile responsiveness.
- Standardize border radii.
- Standardize typography.
- Remove redundant CSS.
- Improve visual hierarchy.

**Independent challenge:** Recreate the Community section layout using HTML and CSS without React.

---

# 6. PHASE 3 — JAVASCRIPT FUNDAMENTALS

This is the foundation of React development.

## 6.1 Core concepts

- Variables: `var`, `let`, `const`.
- Data types.
- Type conversion.
- Operators.
- Conditional statements.
- Loops.
- Functions.
- Scope.
- Hoisting.
- Closures.
- Arrays.
- Objects.
- Destructuring.
- Spread operator.
- Rest parameters.
- Template literals.

## 6.2 Functions

Understand:

- Function declaration.
- Function expression.
- Arrow function.
- Parameters.
- Arguments.
- Return values.
- Callback functions.
- Higher-order functions.
- Pure functions.
- Side effects.

## 6.3 Array methods

Practice:

- `map()`
- `filter()`
- `reduce()`
- `find()`
- `findIndex()`
- `some()`
- `every()`
- `includes()`
- `forEach()`
- `sort()`
- `slice()`
- `splice()`

Understand the difference between methods that mutate arrays and those that return new arrays.

## 6.4 Objects

Study:

- Object creation.
- Object properties.
- Nested objects.
- Object destructuring.
- Object methods.
- Optional chaining.
- Property access.
- Object iteration.

## 6.5 Asynchronous JavaScript

Study:

- Synchronous execution.
- Asynchronous execution.
- Callbacks.
- Promises.
- Promise states.
- `then()`.
- `catch()`.
- `finally()`.
- Async/await.
- Error handling.
- Event loop.
- Microtasks and macrotasks.

## 6.6 EcoSaathi inspection

Identify:

- Array mapping in feature cards.
- Objects containing habit information.
- Functions calculating Green Points.
- Conditional statements for completed habits.
- Functions handling button clicks.
- Date-based data handling.
- Data transformation functions.

**Independent challenge:** Create a habit tracker using plain JavaScript before implementing React.

---

# 7. PHASE 4 — DOM AND BROWSER FUNDAMENTALS

Understand what happens between your code and what you see in the browser.

## Topics

- What is the DOM?
- How the browser parses HTML.
- DOM tree.
- Selecting elements.
- Event listeners.
- Event bubbling.
- Event capturing.
- Event delegation.
- Default browser behaviour.
- Browser rendering.
- Reflow and repaint.
- Browser storage.
- Cookies.
- localStorage.
- sessionStorage.

## EcoSaathi inspection

- Inspect DOM elements.
- Inspect click events.
- Inspect image loading.
- Inspect localStorage.
- Inspect computed CSS.
- Inspect responsive layouts.
- Inspect network requests.

**Important:** React projects still use the browser DOM, but React manages UI updates through its rendering system. Understand when direct DOM manipulation is appropriate and when it should be avoided.

**Independent challenge:** Build a small interactive webpage using vanilla JavaScript and DOM events.

---

# 8. PHASE 5 — REACT FUNDAMENTALS

## 8.1 React architecture

Understand:

- What is React?
- Why React?
- Declarative UI.
- Component-based architecture.
- JSX.
- React rendering.
- Component tree.
- Virtual DOM concepts.
- Reconciliation.

## 8.2 Components

Study:

- Functional components.
- Component composition.
- Reusable components.
- Parent-child relationships.
- Component imports and exports.
- Default exports.
- Named exports.

## 8.3 Props

Understand:

- What are props?
- Passing data.
- Passing functions.
- Destructuring props.
- Default values.
- Props versus state.
- Props are read-only.

## 8.4 State

Understand:

- What is state?
- `useState`.
- State updates.
- Re-rendering.
- Functional state updates.
- Updating objects.
- Updating arrays.
- State immutability.
- Derived state.

## 8.5 Conditional rendering

Practice:

- `if` statements.
- Ternary operators.
- Logical AND.
- Conditional components.
- Loading states.
- Empty states.
- Error states.

## 8.6 Lists and keys

Understand:

- Dynamic rendering.
- `map()`.
- Unique keys.
- Why keys matter.
- Why array indices are not always good keys.

## 8.7 Events

Study:

- `onClick`.
- `onChange`.
- `onSubmit`.
- Event handlers.
- Event arguments.
- Passing functions.
- Preventing default form behaviour.

## 8.8 EcoSaathi inspection

Inspect every React component:

- What does it render?
- What props does it receive?
- What data does it use?
- Does it maintain state?
- Does it contain event handlers?
- Does it map over arrays?
- What CSS styles it?
- Which other components use it?

**Independent challenge:** Rebuild the Community feature cards using React without looking at the existing implementation.

---

# 9. PHASE 6 — REACT HOOKS AND DATA FLOW

Study each hook separately.

## 9.1 useState

- State creation.
- Updating state.
- State immutability.
- Functional updates.
- Multiple state variables.

## 9.2 useEffect

- What is a side effect?
- When does an effect run?
- Dependency array.
- Empty dependency array.
- Cleanup functions.
- Event listener cleanup.
- Timers and subscriptions.
- Avoiding infinite loops.
- Avoiding unnecessary effects.

## 9.3 useRef

- Referencing DOM elements.
- Storing mutable values.
- Difference between state and ref.
- Avoiding unnecessary re-renders.

## 9.4 useMemo and useCallback

- Memoization.
- Expensive calculations.
- Function references.
- Dependency arrays.
- When optimization is actually useful.

## 9.5 Custom hooks

- What are custom hooks?
- Reusing stateful logic.
- Naming conventions.
- Separating UI and logic.

## 9.6 Context API

- Creating context.
- Provider.
- Consumer.
- useContext.
- Shared state.
- Prop drilling.
- Context limitations.

## 9.7 EcoSaathi inspection

Trace:

- HabitsContext.
- AuthContext.
- Data shared between Home and Daily Habits.
- Any custom hooks.
- Components consuming shared state.

**Independent challenge:** Build a small theme switcher using Context API.

---

# 10. PHASE 7 — REACT ROUTER AND APPLICATION NAVIGATION

## Learn

- SPA architecture.
- Client-side routing.
- BrowserRouter.
- Routes.
- Route.
- Link.
- NavLink.
- useNavigate.
- useLocation.
- useParams.
- Nested routes.
- Protected routes.
- Not-found pages.
- Navigation state.

## Inspect EcoSaathi

Understand:

1. Where routes are declared.
2. How pages are imported.
3. How navigation works.
4. How active navigation is identified.
5. How page-specific components render.
6. How unknown routes are handled.

## Practical implementation

- Improve active navigation styles.
- Verify all navigation links.
- Add appropriate route transitions.
- Understand page loading behaviour.
- Implement the nature-based navigation experience.

**Independent challenge:** Create a separate three-page React application with working routing.

---

# 11. PHASE 8 — FORMS AND VALIDATION

## Learn

- HTML forms.
- Controlled components.
- Uncontrolled components.
- Input state.
- Textarea.
- Select.
- Checkbox.
- Radio buttons.
- Form submission.
- Validation.
- Error messages.
- Required fields.
- FormData.
- Input sanitization.

## Inspect

- Login forms.
- Registration forms.
- Profile editing forms.
- Any habit-related inputs.

## Practice

Build:

1. Registration form.
2. Login form.
3. Profile update form.
4. Form with validation.
5. Form with loading and error states.

---

# 12. PHASE 9 — BROWSER STORAGE AND DATA MANAGEMENT

## Learn

- localStorage.
- sessionStorage.
- JSON.stringify.
- JSON.parse.
- Data persistence.
- Date handling.
- Data structures.
- State synchronization.
- Derived calculations.
- Error handling.

## EcoSaathi inspection

Understand the complete habit data flow:

User clicks complete → React event handler → State update → Context update → localStorage update → Home dashboard update.

Inspect:

- Storage key.
- Habit IDs.
- Date-based records.
- Completion status.
- Green Points calculation.
- Refresh behaviour.

## Practical changes

- Improve data handling.
- Test persistence.
- Handle missing data.
- Handle malformed JSON.
- Prevent accidental data loss.
- Verify date changes.

**Important:** Preserve existing `ecosathi_daily_habits` data and existing habit IDs.

---

# 13. PHASE 10 — NATURE ANIMATION ENGINE

This is a major EcoSaathi-specific frontend feature.

## Learn first

### CSS animation
- Keyframes.
- Transforms.
- Transitions.
- Animation timing.
- Opacity.
- Filters.
- Gradient backgrounds.

### JavaScript animation
- Event-driven animation.
- Random values.
- DOM versus React rendering.
- Animation lifecycle.
- Cleanup.
- Performance.

### React concepts
- State.
- Props.
- Context.
- useEffect.
- useRef.
- Conditional rendering.

## Inspect existing code

- NatureMotion.jsx.
- NatureMotion.css.
- Current presets.
- Existing particle effects.
- Existing animation utilities.

## Implementation stages

1. Understand existing NatureMotion.
2. Build independent rainfall animation.
3. Add rainfall to Home.
4. Build independent snowfall animation.
5. Add snowfall to Explore.
6. Build sunshine effect.
7. Add floating leaves to Community.
8. Build blooming flower effect.
9. Add fireflies to Profile.
10. Connect effects to navigation.
11. Implement smooth transitions.
12. Test performance and accessibility.

**Independent challenge:** Build one complete nature effect without AI-generated code.

---

# 14. PHASE 11 — ADVANCED FRONTEND DESIGN

## Learn

- Design systems.
- Typography systems.
- Spacing systems.
- Color systems.
- CSS variables.
- Reusable UI components.
- Component variants.
- Responsive design.
- Grid composition.
- Visual hierarchy.
- Micro-interactions.
- Hover states.
- Loading skeletons.
- Glassmorphism.
- Motion design.

## EcoSaathi inspection

Audit:

- Button.
- Card.
- SectionHeader.
- Navbar.
- Footer.
- Modal.
- Badge.
- Input.
- Shared layout components.

## Practical changes

- Standardize colors.
- Standardize spacing.
- Improve card consistency.
- Improve button variants.
- Improve responsive layouts.
- Reduce repeated CSS.
- Improve empty and loading states.

---

# 15. PHASE 12 — API AND FRONTEND INTEGRATION

## Learn

- HTTP fundamentals.
- REST APIs.
- Request and response.
- JSON.
- GET, POST, PUT, PATCH, DELETE.
- Fetch API.
- Axios.
- Async/await.
- HTTP status codes.
- CORS.
- Headers.
- Authentication tokens.
- API error handling.
- Loading states.
- Environment variables.

## Inspect EcoSaathi

- API service files.
- AuthContext.
- Existing backend endpoints.
- Request payloads.
- Response structures.
- Error handling.

## Practical tasks

- Fetch data.
- Display data.
- Submit forms.
- Handle loading.
- Handle API errors.
- Handle empty responses.
- Connect frontend authentication.
- Test using Postman.

**Team boundary:** Understand backend request/response contracts without unnecessarily duplicating your teammate's backend implementation.

---

# 16. PHASE 13 — DATA VISUALIZATION

## Learn

- Data transformation.
- Data aggregation.
- Chart fundamentals.
- Bar charts.
- Line charts.
- Pie charts.
- Progress indicators.
- Statistics.
- Empty data handling.

## EcoSaathi features

- Habit completion statistics.
- Weekly progress.
- Monthly progress.
- Green Points.
- Reward history.
- Nature activity statistics.

Understand where chart data comes from before implementing the visualization.

---

# 17. PHASE 14 — TESTING AND DEBUGGING

## Learn

- Browser DevTools.
- Console.
- Elements panel.
- Styles panel.
- Network panel.
- Application panel.
- React Developer Tools.
- Breakpoints.
- Debugger.
- Stack traces.
- Error boundaries.
- Unit testing.
- Component testing.
- Integration testing.
- End-to-end testing.

## Practical tasks

- Identify a bug.
- Reproduce the bug.
- Find the root cause.
- Implement a fix.
- Test the fix.
- Check regression in other components.

**Important:** Do not fix errors blindly. Understand the cause before changing code.

---

# 18. PHASE 15 — ACCESSIBILITY AND PERFORMANCE

## Accessibility

- Semantic structure.
- Keyboard navigation.
- Focus management.
- Screen readers.
- ARIA attributes.
- Color contrast.
- Accessible forms.
- Reduced motion.

## Performance

- Image optimization.
- Lazy loading.
- Code splitting.
- Dynamic imports.
- Rendering optimization.
- React.memo.
- useMemo.
- useCallback.
- Bundle analysis.
- CSS performance.
- Animation performance.

## Practical tasks

- Check all pages on mobile.
- Check image loading.
- Optimize heavy animations.
- Remove unused CSS.
- Check accessibility.
- Test reduced motion.
- Reduce unnecessary rendering.

---

# 19. PHASE 16 — BUILD TOOLS AND DEPLOYMENT

## Learn

- What is Vite?
- Development server.
- npm.
- package.json.
- package-lock.json.
- Dependencies.
- Build process.
- Environment variables.
- Production build.
- Deployment.
- Hosting.
- Git.
- GitHub.

## Practical tasks

- Understand existing Vite configuration.
- Run development server.
- Run lint.
- Run production build.
- Fix build errors.
- Verify production environment variables.
- Deploy the frontend.
- Test the live website.

---

# 20. PHASE 17 — CODE QUALITY AND FRONTEND ARCHITECTURE

## Learn

- Separation of concerns.
- Single responsibility principle.
- Reusability.
- DRY principle.
- Maintainability.
- Naming conventions.
- Folder architecture.
- Component abstraction.
- Error handling.
- Refactoring.
- Code reviews.

## Practical tasks

- Inspect every frontend folder.
- Identify duplicated logic.
- Identify unnecessarily large components.
- Separate UI and business logic where appropriate.
- Improve reusable components.
- Remove unused imports and styles.
- Document architectural decisions.

Do not refactor everything at once. Refactor only after understanding dependencies and behaviour.

---

# 21. PHASE 18 — INDEPENDENT FRONTEND DEVELOPMENT

This phase tests whether I can work without relying on AI for every implementation.

## Challenge 1
Build a reusable card component.

## Challenge 2
Build a responsive navigation bar.

## Challenge 3
Build a working habit tracker.

## Challenge 4
Build a weather-based animated background.

## Challenge 5
Build a dashboard using shared React state.

## Challenge 6
Fetch API data and display it.

## Challenge 7
Build a form with validation.

## Challenge 8
Build a responsive profile page.

## Challenge 9
Build a chart-based progress dashboard.

## Challenge 10
Build a complete multi-page frontend application independently.

**Final outcome:** I should be able to build, debug and explain a complete frontend application.

---

# 22. HOW TO INSPECT EVERY EXISTING FILE

For every frontend file, maintain the following record.

## FILE INSPECTION TEMPLATE

### A. File information
- File name:
- Folder:
- File type:
- Purpose:
- Related files:

### B. Conceptual knowledge
- What concepts are used?
- What do these concepts mean?
- Why are they needed?
- What problem do they solve?

### C. Imports
For every import:
- What is being imported?
- From which file or package?
- Why is it required?
- What happens if it is removed?

### D. Code breakdown
For every important code block:
- What is happening?
- Why is it happening?
- What data is being used?
- What is the output?
- Which other code depends on it?

### E. Logic and data flow
- Where does the data come from?
- How is it transformed?
- How is it passed?
- How does it affect the UI?
- What happens when the user interacts?

### F. CSS inspection
- Which classes are used?
- Which styles control the layout?
- Which variables are used?
- What happens on hover?
- What happens on mobile?
- Are there duplicate or unused styles?

### G. Improvement analysis
- What is already good?
- What is unnecessarily complicated?
- What can be improved?
- What should not be changed?
- Are there any performance or accessibility concerns?

### H. Independent practice
Create a small example using the same concepts.

### I. Implementation
- What change will I make?
- Why am I making it?
- What files are affected?
- How will I test it?

### J. Final understanding
- Can I explain the file?
- Can I modify it?
- Can I recreate the important logic?
- What did I learn?

---

# 23. HOW TO USE SEARCH AND DOCUMENTATION

For every new concept:

1. Search for the concept.
2. Open its official documentation.
3. Read the definition.
4. Understand the syntax.
5. Study a basic example.
6. Study an advanced example.
7. Identify common mistakes.
8. Write notes in your own words.
9. Create an independent example.
10. Connect it to EcoSaathi.

## Preferred documentation

- HTML/CSS/JavaScript: https://developer.mozilla.org/
- React: https://react.dev/
- React Router: https://reactrouter.com/
- Vite: https://vite.dev/
- npm: https://docs.npmjs.com/
- Web accessibility: https://www.w3.org/WAI/
- Web performance: https://web.dev/

Use documentation to understand the technology, not just copy code.

---

# 24. DAILY DEVELOPMENT WORKFLOW

For every development task:

| Activity | Suggested time |
|---|---:|
| Concept learning | 30–45 min |
| Documentation research | 20–30 min |
| Existing code inspection | 30–45 min |
| Independent practice | 30–45 min |
| Implementation | 60–90 min |
| Testing and debugging | 20–30 min |
| Notes and revision | 15 min |

These are flexible time blocks, not deadlines.

If a concept is difficult, spend additional time understanding it rather than rushing to the next task.

---

# 25. PROGRESS TRACKER

For every phase, record:

| Field | Record |
|---|---|
| Phase | Current learning phase |
| Concept | What I am studying |
| Documentation | What I researched |
| Files inspected | Files I explored |
| Logic understood | What I can explain |
| Practice | What I built independently |
| Changes | What I modified |
| Errors | What I debugged |
| Testing | What I verified |
| Confidence | How independently I can implement it |
| Next task | What I will learn next |

## Confidence scale

**Level 1:** I have heard about the concept.

**Level 2:** I understand the definition.

**Level 3:** I can explain an existing implementation.

**Level 4:** I can modify the implementation.

**Level 5:** I can write it independently.

**Level 6:** I can debug, optimize and explain the implementation to another developer.

My goal is Level 5–6 for the core frontend concepts.

---

# 26. RULES FOR AI-ASSISTED LEARNING

AI should help me understand the code, not replace my learning.

### Before coding

Ask for:
- Concept explanation.
- Documentation references.
- Existing code analysis.
- Data flow.
- Implementation alternatives.

### During coding

Ask for:
- Hints.
- Error explanations.
- Code reviews.
- Root cause analysis.
- Small corrections.

### After coding

Ask for:
- Logic verification.
- Edge cases.
- Accessibility review.
- Performance review.
- Independent practice questions.

### Strict rules

1. Never replace a complete file without understanding it.
2. Never install a library without understanding why it is required.
3. Never skip existing code inspection.
4. Never modify multiple unrelated features at once.
5. Never ignore browser console errors.
6. Never move to the next task when the current task is not understood.
7. Always maintain notes.
8. Always test the existing functionality after modifications.
9. Always distinguish between what AI suggested and what I independently understood.
10. Prefer official documentation over blindly trusting generated explanations.

---

# 27. FIRST EXECUTION PLAN

Do not begin all 18 phases simultaneously.

Start with this exact sequence:

## Milestone 1 — Understand the existing application

- [ ] Inspect project folder structure.
- [ ] Understand package.json.
- [ ] Understand index.html.
- [ ] Understand main.jsx.
- [ ] Understand App.jsx.
- [ ] Understand existing routing.
- [ ] Draw the application architecture.

## Milestone 2 — Understand the component architecture

- [ ] Inspect the Navbar.
- [ ] Inspect the Footer.
- [ ] Inspect Card.
- [ ] Inspect SectionHeader.
- [ ] Inspect reusable buttons.
- [ ] Inspect shared layout components.
- [ ] Draw the component relationships.

## Milestone 3 — Understand each page

- [ ] Inspect Home.
- [ ] Inspect Explore Nature.
- [ ] Inspect Daily Habits.
- [ ] Inspect Community.
- [ ] Inspect Rewards.
- [ ] Inspect My Profile.
- [ ] Inspect authentication pages.

## Milestone 4 — Understand styling

- [ ] Inspect global CSS.
- [ ] Inspect CSS variables.
- [ ] Inspect typography.
- [ ] Inspect responsive styles.
- [ ] Inspect animations.
- [ ] Inspect unused CSS.
- [ ] Create a design-system reference.

## Milestone 5 — Understand React and application logic

- [ ] Inspect all hooks.
- [ ] Inspect all contexts.
- [ ] Inspect all event handlers.
- [ ] Inspect data flow.
- [ ] Inspect localStorage.
- [ ] Inspect API calls.
- [ ] Trace important user interactions.

## Milestone 6 — Start implementing improvements

- [ ] Fix identified design issues.
- [ ] Improve responsive behaviour.
- [ ] Improve component reusability.
- [ ] Implement nature navigation effects.
- [ ] Improve interactions.
- [ ] Test all pages.

Only after the audit should we finalize the order of individual improvements. This prevents unnecessary rebuilding.

---

# FINAL RULE

**I am not just learning how to write code. I am learning how to read, understand, reason about, modify, debug and independently build frontend applications.**

EcoSaathi is my practical learning laboratory.

Every file I inspect should increase my understanding. Every modification should improve my technical ability. Every feature I implement should increase my confidence as a developer.