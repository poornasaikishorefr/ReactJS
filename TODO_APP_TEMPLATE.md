# Todo/Task Manager Template

## Redux Slice Structure

```javascript
// slices/taskSlice.js
const initialState = {
  tasks: [
    { id: 1, title: 'Learn Redux', category: 'Learning', priority: 'high', status: 'pending', dueDate: '2026-05-30' },
    { id: 2, title: 'Build Projects', category: 'Work', priority: 'medium', status: 'in-progress', dueDate: '2026-06-01' },
  ],
  filter: { status: 'all', category: 'all', priority: 'all' },
  status: 'idle'
}

// Reducers
addTask: (state, action) => { state.tasks.unshift(action.payload) }
deleteTask: (state, action) => { state.tasks = state.tasks.filter(t => t.id !== action.payload) }
updateTask: (state, action) => {
  const task = state.tasks.find(t => t.id === action.payload.id)
  if(task) Object.assign(task, action.payload)
}
setFilter: (state, action) => { state.filter = action.payload }
```

## Components

**TaskCard.jsx**
- Show task title, priority badge, category, due date
- Buttons: Edit, Delete, Mark Complete
- Colors based on priority (red=high, yellow=medium, green=low)

**TaskForm.jsx** (Dynamic Form)
```javascript
const fields = [
  { name: 'title', type: 'text', label: 'Task Title', required: true },
  { name: 'category', type: 'select', label: 'Category', options: ['Work', 'Personal', 'Shopping'] },
  { name: 'priority', type: 'select', label: 'Priority', options: ['Low', 'Medium', 'High'] },
  { name: 'dueDate', type: 'date', label: 'Due Date', required: true },
]
```

**FilterButtons.jsx**
- Filter by: All, Completed, Pending
- Filter by: Category dropdown
- Filter by: Priority

**StatsCard.jsx**
- Total tasks
- Completed: X%
- Pending: X%
- Due Today: X

## Key Features
- Filter tasks by status/category/priority
- Mark complete (update status)
- Progress percentage
- Due date highlighting
- localStorage for persistence

**Difficulty: EASY** - Best to build second!
