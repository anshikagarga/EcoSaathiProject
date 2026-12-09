# EcoSaathi – Daily Habits Codebase Inspection

**Project:** EcoSaathi  
**Phase:** 6.2 – Daily Habits  
**Sub-Phase:** 6.2.1 – Existing Codebase Inspection  
**Status:** Inspection Completed

---

## 1. Objective

The purpose of this inspection is to understand the existing Daily Habits implementation before making any modifications.

The main objective is to reuse the existing habit tracker, shared context, localStorage persistence, Green Points calculation, and analytics functionality without creating duplicate components or changing the existing data structure.

## 2. Existing File Structure

The following files are involved in the Daily Habits implementation:

```text
Frontend/
├── Docs/
│   └── Daily-Habits-Inspection.md
├── src/
│   ├── components/
│   │   └── sections/
│   │       ├── DailyHabits.jsx
│   │       └── DailyHabits.css
│   ├── context/
│   │   └── HabitsContext.jsx
│   ├── pages/
│   │   ├── DailyHabits.jsx
│   │   └── DailyHabits.css
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── App.jsx
│   └── main.jsx
```

## 3. Existing Architecture

The Daily Habits feature has two main UI layers.

### 3.1 Daily Habits Tracker Component

**File:** `src/components/sections/DailyHabits.jsx`

Responsibilities:

- Display six daily sustainability habits.
- Allow users to mark habits as completed or incomplete.
- Display daily completion progress.
- Show an animated growing plant.
- Display the current plant growth stage.
- Provide a reset option for today's completed habits.

The component uses the `useHabits()` hook to access shared habit data.

### 3.2 Daily Habits Page

**File:** `src/pages/DailyHabits.jsx`

Responsibilities:

- Render the existing Daily Habits tracker.
- Display completed habits for today.
- Show daily progress percentage.
- Display total completed activities.
- Display total Green Points.
- Show current and longest streak when impact data is available.
- Display environmental impact statistics.
- Display weekly activity using Recharts.

The page reuses the existing tracker component instead of creating another tracker.

## 4. Existing Daily Habits

The application currently contains six predefined habits.

| Habit ID | Habit Name |
|---|---|
| segregate-waste | Segregate Your Waste |
| save-water | Save Water |
| avoid-plastic | Avoid Single-Use Plastic |
| plant-trees | Plant More Trees |
| reuse-recycle | Reuse and Recycle |
| save-electricity | Save Electricity |

**Important:** Existing habit IDs must not be changed because they are used by the Context and stored user data.

## 5. HabitsContext Implementation

**File:** `src/context/HabitsContext.jsx`

The application uses React Context API to manage shared habit data.

### 5.1 LocalStorage Configuration

```js
const STORAGE_KEY = 'ecosathi_daily_habits';
const POINTS_PER_HABIT = 10;
```

Habit data is stored in browser localStorage.

This allows completed habits to remain available after refreshing the page.

### 5.2 Date-wise Data Structure

Habit completion data is stored using dates as object keys.

Example:

```js
{
  "2026-12-09": [
    "save-water",
    "avoid-plastic"
  ],
  "2026-12-08": [
    "plant-trees"
  ]
}
```

Each date maintains its own list of completed habit IDs.

### 5.3 Important Context Functions

| Function | Responsibility |
|---|---|
| `readHabitStore()` | Reads and validates saved habit data from localStorage. |
| `getTodayKey()` | Generates the current date in YYYY-MM-DD format. |
| `toggleHabit()` | Marks a habit complete or incomplete. |
| `resetToday()` | Resets only the current day's completed habits. |
| `useHabits()` | Provides access to shared habit data and functions. |

### 5.4 Context Values

The Context provides:

- `habitStore`
- `completedIds`
- `today`
- `toggleHabit`
- `resetToday`
- `totalCompleted`
- `totalPoints`
- `pointsPerHabit`
- `habitCount`
- `impactStats`
- `impactStatus`

## 6. Green Points Calculation

The existing application awards 10 Green Points for every completed habit.

```js
const POINTS_PER_HABIT = 10;

const totalPoints = totalCompleted * POINTS_PER_HABIT;
```

Examples:

| Completed Habits | Green Points |
|---:|---:|
| 1 | 10 |
| 2 | 20 |
| 3 | 30 |
| 4 | 40 |
| 5 | 50 |
| 6 | 60 |

**Important distinction:**

- `completedIds` represents today's completed habits.
- `totalCompleted` represents completed habits across all stored dates.
- `totalPoints` represents all-time Green Points.

## 7. Environmental Impact Integration

The existing Context contains two backend API integrations.

### 7.1 Habit Synchronization

```text
POST /api/habits/sync
```

Sends:

- `habitStore`
- `totalCompleted`
- `totalPoints`

### 7.2 Environmental Impact Calculation

```text
POST /api/impact/calculate
```

Sends the existing `habitStore`.

The expected impact response contains:

- `currentStreak`
- `longestStreak`
- `co2SavedKg`
- `waterSavedLiters`
- `plasticSavedGrams`

The Context maintains an `impactStatus` to represent loading, ready, or unavailable states.

The existing page displays fallback information when impact data is unavailable.

**Note:** The presence of these API calls is verified in the frontend code. Actual backend availability and API response behaviour must be tested separately.

## 8. CSS and Responsive Design

### 8.1 Tracker CSS

**File:** `src/components/sections/DailyHabits.css`

Existing design features:

- Nature-themed background image.
- Dark green gradient overlay.
- Glassmorphism-style garden panel.
- Animated plant presentation.
- Interactive habit cards.
- Completed and incomplete card states.
- Hover transitions.
- Reduced-motion accessibility support.

Responsive behaviour:

| Screen | Layout |
|---|---|
| Desktop | Plant panel on the left and habit cards on the right. |
| Tablet | Plant panel above the habit cards. |
| Mobile | Single-column habit cards. |

### 8.2 Page CSS

**File:** `src/pages/DailyHabits.css`

Responsible for page-level analytics styling:

- Analytics dashboard.
- Progress and statistics cards.
- Green Points display.
- Environmental impact panels.
- Weekly activity chart.
- Responsive grid layouts.

The tracker CSS and page CSS have separate responsibilities and should remain separate.

## 9. Routing Inspection

**File:** `src/routes/AppRoutes.jsx`

The following route already exists:

```jsx
<Route path="/daily-habits" element={<DailyHabits />} />
```

The page is rendered inside the existing `MainLayout`.

No additional Daily Habits route is required.

## 10. Global Provider Configuration

**File:** `src/main.jsx`

The application wraps `App` with the existing `HabitsProvider`.

```jsx
<HabitsProvider>
  <App />
</HabitsProvider>
```

Therefore, all pages rendered inside the application routes can access the same HabitsContext.

A second provider must not be added around the Daily Habits page because that would create a separate Context state.

## 11. Important Implementation Constraints

Before proceeding with further development:

1. Preserve the existing six habit IDs.
2. Preserve the localStorage key `ecosathi_daily_habits`.
3. Preserve the existing date-wise data structure.
4. Preserve the existing 10 Green Points per completed habit.
5. Reuse the existing `HabitsContext`.
6. Reuse the existing Daily Habits tracker component.
7. Do not create duplicate habit-tracking functionality.
8. Do not add another `HabitsProvider`.
9. Preserve the existing backend integration.
10. Avoid breaking the Home page or other application routes.
11. Maintain responsive behaviour across desktop, tablet, and mobile.

## 12. Inspection Conclusion

The existing EcoSaathi project already has a functional Daily Habits foundation consisting of:

- A reusable habit tracker.
- Six predefined sustainability habits.
- A shared React Context.
- Date-wise localStorage persistence.
- Green Points calculation.
- Environmental impact API integration.
- Weekly activity analytics.
- Responsive tracker and page styling.
- An existing `/daily-habits` route.
- A globally configured HabitsProvider.

The next development phase should focus on reviewing and improving the dedicated Daily Habits page while reusing the existing implementation.

---

**Inspection Status:** Completed  
**Next Phase:** 6.2.2 – Dedicated Daily Habits Page Review and Finalization