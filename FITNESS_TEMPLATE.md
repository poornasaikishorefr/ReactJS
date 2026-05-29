# Fitness Tracker Template

## Redux Slices

**workoutSlice.js**
```javascript
initialState = {
  workouts: [
    { id: 1, type: 'Running', duration: 30, distance: 5, calories: 300, date: '2026-05-29' },
    { id: 2, type: 'Gym', duration: 60, exercises: ['Bench', 'Squat'], calories: 500, date: '2026-05-29' }
  ],
  status: 'idle'
}

addWorkout: Create new workout
deleteWorkout: Delete workout
updateWorkout: Edit workout
```

**progressSlice.js**
```javascript
calculations = {
  totalCalories: sum of all workouts,
  totalDistance: sum of running distance,
  totalTime: sum of all workout time,
  weeklyStats: grouped by week,
  monthlyStats: grouped by month
}

calculateProgress: Compute statistics
```

## Components

**WorkoutCard.jsx**
- Show type, duration, calories, date
- Progress badge (e.g., "100km completed!")
- Edit/Delete buttons

**WorkoutForm.jsx** (Dynamic)
```javascript
fields = [
  { name: 'type', type: 'select', options: ['Running', 'Gym', 'Yoga', 'Cycling'] },
  { name: 'duration', type: 'number', label: 'Minutes' },
  { name: 'calories', type: 'number' },
  { name: 'distance', type: 'number', label: 'KM' },
  { name: 'date', type: 'date', required: true }
]
```

**ProgressChart.jsx**
- Show weekly calories burned
- Total distance chart
- Time spent per week

**GoalTracker.jsx**
- Current goals (e.g., 1000 cal/week)
- Progress bars
- Goal completion %

## Pages

**DashboardPage.jsx** - Overview + recent workouts
**WorkoutsPage.jsx** - All workouts with filters
**ProgressPage.jsx** - Charts and statistics
**GoalsPage.jsx** - Set/edit goals

## Key Features
- Automatic calculations (total calories, distance)
- Weekly/monthly statistics
- Goal tracking
- Chart visualization (can use Chart.js library)
- Progress notifications

**Difficulty: MEDIUM** - Calculations more complex
