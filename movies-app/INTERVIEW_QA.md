# 🎤 INTERVIEW Q&A - LIKELY EXAM QUESTIONS

## **REDUX TOOLKIT QUESTIONS**

### Q1: What is the difference between Redux and Context API?
**Answer:**
- **Redux**: For complex global state, debugging tools, middleware support
- **Context**: Simpler, for theme/auth, less boilerplate
- Redux is like a professional state management system, Context is lightweight

**Code Example:**
```javascript
// Redux - Complex app
const status = useSelector(getStatus); // Comes from store
dispatch(fetchMovies()); // Centralized action

// Context - Simple global state
const { theme, toggleTheme } = useTheme(); // Direct from context
```

---

### Q2: What is createAsyncThunk and why use it?
**Answer:**
Creates an async action that automatically dispatches 3 states:
1. **Pending** - Before API call
2. **Fulfilled** - After success
3. **Rejected** - After error

No need to manually create these actions.

**Code:**
```javascript
export const fetchMovies = createAsyncThunk("movies/fetch", async () => {
  const res = await api.get("/movies");
  return res.data; // This becomes action.payload
});

// Automatically handles pending/fulfilled/rejected
```

---

### Q3: What goes in extraReducers?
**Answer:**
Handles async thunk states. You can't use regular `reducers` for async because actions dispatch AFTER the thunk finishes.

```javascript
extraReducers: (builder) => {
  builder
    .addCase(fetchMovies.pending, (state) => {
      state.loading = true; // Show spinner
    })
    .addCase(fetchMovies.fulfilled, (state, action) => {
      state.data = action.payload; // Update state
      state.loading = false;
    })
    .addCase(fetchMovies.rejected, (state, action) => {
      state.error = action.error.message; // Show error
      state.loading = false;
    });
}
```

---

### Q4: What's the difference between reducers and extraReducers?
**Answer:**
- **reducers**: For synchronous actions in createSlice
- **extraReducers**: For async thunks or external actions

```javascript
// Sync action
reducers: {
  setTheme: (state, action) => {
    state.theme = action.payload;
  }
}

// Async action
extraReducers: {
  [fetchData.fulfilled]: (state, action) => {
    state.data = action.payload;
  }
}
```

---

### Q5: How do you dispatch an action in a component?
**Answer:**
Use `useDispatch` hook

```javascript
import { useDispatch } from 'react-redux';
import { addMovie } from '../slices/movieSlice';

const Component = () => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addMovie({ title: "New Movie" }));
  };
};
```

---

## **CUSTOM HOOKS QUESTIONS**

### Q1: What is a custom hook?
**Answer:**
A JavaScript function that uses React hooks inside it. Must start with "use" prefix. Makes logic reusable.

**Example:**
```javascript
// This is a custom hook
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(url).then(res => setData(res.json()));
  }, [url]);
  
  return data;
};

// Usage
const { data } = useFetch('/api/movies');
```

---

### Q2: How is a custom hook different from a regular function?
**Answer:**
- **Regular function**: Can't use hooks inside (useState, useEffect, etc.)
- **Custom hook**: MUST use hooks, gets re-render signals from React

```javascript
// ❌ Wrong - Regular function calling hooks
function getData() {
  const [data, setData] = useState([]); // ERROR!
}

// ✅ Correct - Custom hook
function useGetData() {
  const [data, setData] = useState([]);
  return data;
}
```

---

### Q3: Why use custom hooks instead of regular functions?
**Answer:**
- Reusable logic
- Hooks integration (useState, useEffect)
- Cleaner components
- Better separation of concerns

```javascript
// Before (duplicated in many components)
const Component1 = () => {
  const [data, setData] = useState();
  useEffect(() => { fetch('/api') }, []);
};

const Component2 = () => {
  const [data, setData] = useState();
  useEffect(() => { fetch('/api') }, []);
};

// After (using custom hook)
const useFetch = (url) => { /* logic */ };

const Component1 = () => {
  const data = useFetch('/api');
};

const Component2 = () => {
  const data = useFetch('/api');
};
```

---

### Q4: Can you use hooks inside loops or conditions?
**Answer:**
**NO!** This is a React rule. Hooks must be called at top level.

```javascript
// ❌ WRONG - Hook inside condition
if (condition) {
  const [data, setData] = useState();
}

// ❌ WRONG - Hook inside loop
for (let i = 0; i < 5; i++) {
  const [data, setData] = useState();
}

// ✅ CORRECT - Top level
const [data, setData] = useState();
if (condition) {
  setData(value);
}
```

---

### Q5: How do you handle cleanup in useEffect?
**Answer:**
Return a function from useEffect. It runs before component unmounts or before next effect.

```javascript
useEffect(() => {
  const subscription = subscribe();
  
  // Cleanup function
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

---

## **SKELETON LOADER QUESTIONS**

### Q1: Why use skeleton loaders instead of "Loading..." text?
**Answer:**
- Better UX - shows content structure
- Perceived performance improvement
- Professional feel
- Reduces layout shift (CLS)

---

### Q2: How do you create shimmer animation?
**Answer:**
Use CSS linear gradient with `background-position` animation

```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
```

---

### Q3: How do you show skeleton while loading?
**Answer:**
Use conditional rendering based on loading state

```javascript
{loading ? (
  <>
    <SkeletonCard />
    <SkeletonCard />
  </>
) : (
  <>
    <RealCard data={data[0]} />
    <RealCard data={data[1]} />
  </>
)}
```

---

## **DYNAMIC FORM QUESTIONS**

### Q1: What is a dynamic form?
**Answer:**
A form that generates inputs from configuration object. Not hardcoded fields.

```javascript
// Config-driven
const config = [
  { name: 'email', type: 'email', label: 'Email' },
  { name: 'password', type: 'password', label: 'Password' }
];

<DynamicForm config={config} onSubmit={handleSubmit} />
```

---

### Q2: Why use dynamic forms?
**Answer:**
- Reuse same component for different forms
- Less code duplication
- Easy to modify layout
- Maintain from single place

---

### Q3: How do you validate in dynamic form?
**Answer:**
Loop through config, check required fields

```javascript
const validate = () => {
  const errors = {};
  
  config.forEach(field => {
    if (field.required && !values[field.name]) {
      errors[field.name] = `${field.label} is required`;
    }
  });
  
  return errors;
};
```

---

### Q4: How do you handle different field types?
**Answer:**
Use switch statement in render function

```javascript
const renderField = (field) => {
  switch (field.type) {
    case 'text':
      return <input type="text" {...props} />;
    case 'textarea':
      return <textarea {...props} />;
    case 'select':
      return (
        <select {...props}>
          {field.options.map(opt => <option>{opt}</option>)}
        </select>
      );
    default:
      return <input {...props} />;
  }
};
```

---

## **THEME QUESTIONS**

### Q1: Should you use Redux or Context for theme?
**Answer:**
**Context API** is better because:
- Theme is UI-level state, not app-level
- Simpler, less boilerplate
- Doesn't require Redux setup
- Perfect for global UI state

---

### Q2: How do you persist theme to localStorage?
**Answer:**
Save to localStorage when theme changes

```javascript
const [theme, setTheme] = useState(() => {
  return localStorage.getItem('theme') || 'light';
});

const toggleTheme = () => {
  setTheme(prev => {
    const newTheme = prev === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    return newTheme;
  });
};
```

---

### Q3: How do you detect system theme preference?
**Answer:**
Use `window.matchMedia`

```javascript
const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

const initialTheme = localStorage.getItem('theme') || (isDarkMode ? 'dark' : 'light');
```

---

### Q4: How do you apply theme styles?
**Answer:**
Pass theme values to style prop or use CSS variables

```javascript
// Method 1: Inline styles
<div style={{
  background: theme === 'dark' ? '#000' : '#fff',
  color: theme === 'dark' ? '#fff' : '#000'
}}>

// Method 2: CSS class
<div className={`page page-${theme}`}>

// Method 3: CSS variables
<div style={{
  background: `var(--bg-${theme})`
}}>
```

---

## **GENERAL REACT QUESTIONS**

### Q1: What's the difference between props and state?
**Answer:**
- **Props**: Read-only data passed from parent → child
- **State**: Mutable data owned by component

```javascript
// Props - read only
const Child = ({ name }) => <div>{name}</div>;

// State - mutable
const Parent = () => {
  const [name, setName] = useState('John');
  return <Child name={name} />;
};
```

---

### Q2: What's the dependency array in useEffect?
**Answer:**
Tells React when to re-run the effect

```javascript
// Run once on mount
useEffect(() => {}, []);

// Run when prop changes
useEffect(() => {}, [prop]);

// Run on every render
useEffect(() => {});
```

---

### Q3: What are controlled vs uncontrolled components?
**Answer:**
- **Controlled**: React state controls value
- **Uncontrolled**: DOM controls value (refs)

```javascript
// Controlled
const [value, setValue] = useState('');
<input value={value} onChange={e => setValue(e.target.value)} />

// Uncontrolled
const inputRef = useRef();
<input ref={inputRef} />
// Access: inputRef.current.value
```

---

### Q4: How do you prevent unnecessary re-renders?
**Answer:**
Use `React.memo` for components, `useCallback` for functions, `useMemo` for values

```javascript
// Memoize component
const Card = React.memo(({ title }) => <div>{title}</div>);

// Memoize function
const handleClick = useCallback(() => {
  doSomething();
}, []);

// Memoize value
const expensiveValue = useMemo(() => {
  return calculation();
}, [dependency]);
```

---

## **CODE WRITE PATTERNS**

### Pattern 1: Fetch on mount
```javascript
useEffect(() => {
  dispatch(fetchData());
}, []); // Empty array = run once
```

### Pattern 2: Fetch when prop changes
```javascript
useEffect(() => {
  dispatch(fetchData(id));
}, [id]); // Re-run when id changes
```

### Pattern 3: Cleanup
```javascript
useEffect(() => {
  const subscription = subscribe();
  return () => subscription.unsubscribe();
}, []);
```

### Pattern 4: Conditional fetch
```javascript
useEffect(() => {
  if (status === 'idle') {
    dispatch(fetchData());
  }
}, [status]);
```

---

## 🎯 TIPS FOR EXAM

1. **Redux**: Always show pending/fulfilled/rejected states
2. **Hooks**: Start hook function names with "use"
3. **Forms**: Always validate before submit
4. **Theme**: Show both light and dark examples
5. **Error Handling**: Don't forget try-catch or .catch()
6. **Loading States**: Always show skeleton/spinner while loading
7. **Comments**: Explain complex logic with comments
8. **Variable Names**: Use clear, descriptive names
9. **Key in Lists**: Always use unique key, not index
10. **Props Validation**: Document what props component expects
