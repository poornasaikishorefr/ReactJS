# 📇 QUICK REFERENCE CARD - Study This Before Exam

## ONE-PAGE CHEAT SHEET

---

## **REDUX TOOLKIT**

```javascript
// 1. THUNK (Async action)
export const fetchData = createAsyncThunk("slice/fetch", async () => {
  return await api.get("/endpoint");
});

// 2. SLICE
const slice = createSlice({
  name: "data",
  initialState: { status: "idle", data: null, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, state => { state.status = "loading"; })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  }
});

// 3. COMPONENT
const Component = () => {
  const dispatch = useDispatch();
  const { data, status } = useSelector(state => state.slice);
  
  useEffect(() => {
    dispatch(fetchData());
  }, []);
  
  return status === "loading" ? <Loading /> : <Data data={data} />;
};
```

---

## **CUSTOM HOOKS**

```javascript
// Pattern
export const useHookName = (param) => {
  const [state, setState] = useState(initial);
  
  useEffect(() => {
    // Side effect logic
  }, [dependency]);
  
  return { state, function };
};

// Usage
const { state, function } = useHookName(param);
```

---

## **SKELETON LOADER**

```javascript
// Component
const SkeletonCard = () => (
  <div className="skeleton">
    <div className="skeleton-item"></div>
  </div>
);

// CSS
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
.skeleton-item {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  animation: shimmer 2s infinite;
}

// Usage
{loading ? <SkeletonCard /> : <RealCard />}
```

---

## **DYNAMIC FORM**

```javascript
// Config
const config = [
  { name: 'field1', type: 'text', label: 'Label', required: true },
  { name: 'field2', type: 'select', label: 'Label', options: [...] }
];

// Component
<DynamicForm config={config} onSubmit={handleSubmit} />

// Component logic
const DynamicForm = ({ config, onSubmit }) => {
  const [values, setValues] = useState({});
  
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {config.map(field => (
        <input
          key={field.name}
          name={field.name}
          value={values[field.name]}
          onChange={handleChange}
        />
      ))}
      <button>Submit</button>
    </form>
  );
};
```

---

## **THEME CONTEXT**

```javascript
// Setup
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook
export const useTheme = () => useContext(ThemeContext);

// Usage
const { theme, toggleTheme } = useTheme();
```

---

## **STATES YOU NEED TO SHOW**

| Situation | Show |
|-----------|------|
| Fetching data | SkeletonCard or spinner |
| Form submitting | Disabled button + "Loading..." |
| API error | Error message |
| Success | Success message |
| Idle | Normal UI |

---

## **IMPORT STATEMENTS**

```javascript
// Redux
import { useDispatch, useSelector } from 'react-redux';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// React
import { useState, useEffect, useContext } from 'react';

// Router
import { useNavigate, useParams } from 'react-router-dom';

// Axios (or your HTTP client)
import { api } from '../constants/axios';
```

---

## **COMMON ERRORS & FIXES**

| Error | Cause | Fix |
|-------|-------|-----|
| "Cannot use hook in condition" | Hooks outside top level | Move hook to top of function |
| "Component not re-rendering" | Missing dependency | Add to useEffect deps |
| "selector is not a function" | Wrong Redux import | Use useSelector correctly |
| "Context not found" | Provider missing | Wrap app with Provider |
| "Thunk not dispatching" | Status check wrong | Check status name exactly |

---

## **THINGS PROFESSOR WILL ASK**

1. **Why use Redux?** - Predictable state, debugging, centralized
2. **Why custom hooks?** - Reusability, encapsulation, DRY
3. **Why skeleton loader?** - Better UX, shows structure
4. **Why dynamic form?** - Reuse, config-driven, less code
5. **Why Context for theme?** - Simpler than Redux for UI state

---

## **CODE YOU MUST KNOW**

```javascript
// Dispatch action
dispatch(actionName(params));

// Get state
const state = useSelector(selector);

// Handle form input
const [form, setForm] = useState({ field: '' });
const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

// Fetch on mount
useEffect(() => {
  fetchData();
}, []);

// Conditional rendering
{loading ? <Skeleton /> : <Content />}

// Get from context
const { value } = useContext(Context);
// Or
const { value } = useCustomHook();
```

---

## **FILE STRUCTURE**

```
src/
├── components/
│   ├── DynamicForm.jsx          ← Reusable form
│   ├── SkeletonCard.jsx         ← Loading skeleton
│   ├── ThemeToggle.jsx          ← Theme switch button
│   ├── AddMovieComponent.jsx    ← Uses Redux
│   └── GetMoviesComponent.jsx   ← Uses custom hook
├── hooks/
│   └── useFetchData.js          ← Custom hook
├── context/
│   └── ThemeContext.jsx         ← Theme provider
├── slices/
│   └── movieSlice.js            ← Redux thunk
└── styles/
    ├── DynamicForm.css
    ├── SkeletonCard.css
    └── ThemeToggle.css
```

---

## **COPY-PASTE COMMANDS**

```bash
# Might need during exam
npm install @reduxjs/toolkit react-redux

# Start app
npm start

# Build
npm build

# Test
npm test
```

---

## **TIMING IN EXAM**

- **Redux**: 20 mins
- **Custom Hook**: 15 mins
- **Skeleton Loader**: 10 mins
- **Dynamic Form**: 20 mins
- **Theme**: 15 mins
- **Testing & cleanup**: 10 mins
- **Total**: ~90 mins (give yourself extra time)

---

## **SUBMIT CHECKLIST**

### Files to submit:
- [ ] `src/slices/movieSlice.js` (Redux with addMovie)
- [ ] `src/components/AddMovieComponent.jsx` (Redux usage)
- [ ] `src/hooks/useFetchData.js` (Custom hook)
- [ ] `src/components/GetMoviesComponent.jsx` (Hook usage)
- [ ] `src/components/SkeletonCard.jsx` (Skeleton component)
- [ ] `src/styles/SkeletonCard.css` (Skeleton styles)
- [ ] `src/components/DynamicForm.jsx` (Dynamic form)
- [ ] `src/styles/DynamicForm.css` (Form styles)
- [ ] `src/context/ThemeContext.jsx` (Theme context)
- [ ] `src/components/ThemeToggle.jsx` (Theme button)
- [ ] `src/styles/ThemeToggle.css` (Toggle styles)
- [ ] Plus documentation explaining everything

---

## **LAST-MINUTE TIPS**

1. **Test each feature** before submitting
2. **Add comments** to your code
3. **Handle errors** - don't forget try-catch
4. **Show loading states** - always
5. **Persist data** where needed (localStorage, Redux)
6. **Mobile responsive** - check on mobile view
7. **No console errors** - fix warnings
8. **Descriptive variable names** - not `x`, `y`, `data1`
9. **Functions should have one job** - single responsibility
10. **DRY** - Don't Repeat Yourself

---

## **DEEP BREATH! YOU GOT THIS! 🚀**

You've learned:
✅ Redux Toolkit (createAsyncThunk, createSlice, extraReducers)
✅ Custom Hooks (useFetchData pattern)
✅ Skeleton Loaders (CSS animations)
✅ Dynamic Forms (config-driven)
✅ Theme System (Context API)

All are implemented and working in your app!
The concepts are solid. The code is clean.
You're ready for the exam!

**Study the 4 documentation files:**
1. EXAM_STUDY_GUIDE.md - Concepts
2. IMPLEMENTATION_GUIDE.md - How it works
3. CODE_SNIPPETS.md - Copy-paste ready
4. INTERVIEW_QA.md - Q&A practice
5. COMPLETE_WALKTHROUGH.md - Everything together

**Read one file 3 times minimum before exam.**
Repetition = Memory!

Good luck! 💪
