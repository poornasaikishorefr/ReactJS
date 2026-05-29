# 🎓 FRONTEND ADVANCED REACTJS - EXAM STUDY GUIDE

## EXAM TASKS BREAKDOWN

---

## **TASK 1: Redux Toolkit with POST Request (Add Movie)** ✅

### Key Concepts:

#### A) What is Redux Toolkit?
Redux Toolkit is a library that **simplifies Redux** by reducing boilerplate code:
- Combines actions + reducers = **Slices**
- Automatic thunks handling with **createAsyncThunk**
- Built-in Immer for immutable updates

#### B) How createAsyncThunk works:

```javascript
// Step 1: Create async thunk
export const addMovie = createAsyncThunk("movies/addMovie", async (movieData) => {
  const response = await movieApi.post("/movies/add", movieData);
  return response.data; // This is the payload when fulfilled
});

// Step 2: Handle in extraReducers
.addCase(addMovie.pending, (state) => {
  state.status = "loading";  // Loading state
})
.addCase(addMovie.fulfilled, (state, action) => {
  state.status = "success";  // Success - use action.payload
})
.addCase(addMovie.rejected, (state, action) => {
  state.error = action.error.message;  // Error handling
  state.status = "failed";
})
```

#### C) How to use in Component:

```javascript
// 1. Import dispatch and selector
import { useDispatch, useSelector } from 'react-redux';
import { addMovie, getMoviesStatus, getMoviesError } from '../slices/movieSlice';

// 2. In component
const dispatch = useDispatch();
const status = useSelector(getMoviesStatus);
const error = useSelector(getMoviesError);

// 3. On form submit
const handleSubmit = (e) => {
  e.preventDefault();
  dispatch(addMovie(movieData)); // Dispatch thunk with data
};

// 4. Show loading/error states
{status === 'loading' && <p>Adding movie...</p>}
{error && <p>Error: {error}</p>}
```

### ✅ Implementation Status:
- **movieSlice.js**: ✅ DONE (addMovie thunk already exists)
- **AddMovieComponent.jsx**: ✅ DONE (already dispatches addMovie)

**What was implemented:**
```javascript
// In movieSlice.js - already there:
export const addMovie = createAsyncThunk("movies/addMovie", async (movieData) => {
  const response = await movieApi.post(movieRequests.addMovie, movieData);
  return response.data;
});

// In AddMovieComponent.jsx - already there:
const dispatch = useDispatch();
dispatch(addMovie(formData));
```

---

## **TASK 2: Custom Hook - useFetchData** ✅

### Key Concepts:

#### A) What is a Custom Hook?
A custom hook is a **reusable function** that uses React hooks inside it:
- Starts with `use` prefix
- Can use useState, useEffect, other hooks
- Returns values that component can use
- **DRY Principle**: Don't Repeat Yourself

#### B) How useFetchData works:

```javascript
export const useFetchData = (endpoint) => {
  const [data, setData] = useState(null);        // Store API response
  const [loading, setLoading] = useState(true);  // Track loading state
  const [error, setError] = useState(null);      // Track errors

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await movieApi.get(endpoint);
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (endpoint) {
      fetchData();
    }
  }, [endpoint]); // Re-run when endpoint changes

  return { data, loading, error }; // Return object
};
```

#### C) How to use in Component:

```javascript
// Destructure the values - they match: { data, loading, error }
const { data, loading, error } = useFetchData(movieRequests.fetchAllMovies);

// Use them
if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error}</p>;
return <div>{/* render data */}</div>;
```

### ✅ Implementation Status:
- **useFetchData.js**: ✅ DONE (hook already exists)
- **GetMoviesComponent.jsx**: ✅ DONE (already uses hook correctly)

**What was implemented:**
```javascript
// In useFetchData.js - already there:
const { data, loading, error } = useFetchData(movieRequests.fetchAllMovies);

// In GetMoviesComponent.jsx - already there:
const { data, loading, error } = useFetchData(movieRequests.fetchAllMovies);
```

---

## **TASK 3: Skeleton Loader Component** 🆕

### Key Concepts:

#### A) What is a Skeleton Loader?
A **skeleton loader** is a placeholder that mimics content shape:
- Fake cards with animated shimmer effect
- Shows while data is loading
- Better UX than just "Loading..." text

#### B) Implementation approach:
```javascript
// 1. Create SkeletonCard component
// 2. Show multiple skeletons while loading
// 3. Replace with real cards when data arrives

// Usage:
{loading ? (
  <>
    <SkeletonCard />
    <SkeletonCard />
    <SkeletonCard />
  </>
) : (
  <div>{/* real cards */}</div>
)}
```

#### C) Animation with CSS:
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

## **TASK 4: Dynamic Form Component** 🆕

### Key Concepts:

#### A) What is a Dynamic Form?
A form that builds itself from **configuration data**:
```javascript
const config = [
  { name: 'title', type: 'text', label: 'Movie Title', required: true },
  { name: 'description', type: 'textarea', label: 'Description' },
  { name: 'rating', type: 'select', label: 'Rating', options: [1,2,3,4,5] },
];

<DynamicForm config={config} onSubmit={handleSubmit} />
```

#### B) Benefits:
- Reusable across different forms
- Easy to modify field layout
- Reduced code duplication

#### C) Implementation approach:
```javascript
const DynamicForm = ({ config, onSubmit, initialValues = {} }) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      onSubmit(values);
    }}>
      {config.map((field) => (
        <div key={field.name}>
          <label>{field.label}</label>
          {field.type === 'select' ? (
            <select name={field.name} value={values[field.name]} onChange={handleChange}>
              {field.options.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          ) : field.type === 'textarea' ? (
            <textarea name={field.name} value={values[field.name]} onChange={handleChange} />
          ) : (
            <input type={field.type} name={field.name} value={values[field.name]} onChange={handleChange} />
          )}
        </div>
      ))}
      <button type="submit">Submit</button>
    </form>
  );
};
```

---

## **TASK 5: Dark/Light Theme** �987

### Key Concepts:

#### A) What is Theme?
A system for switching between **color schemes**:
- Light: Light backgrounds, dark text
- Dark: Dark backgrounds, light text

#### B) Implementation with Context:
```javascript
// 1. Create ThemeContext
const ThemeContext = createContext();

// 2. Create Provider
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom hook
export const useTheme = () => useContext(ThemeContext);
```

#### C) Using in components:
```javascript
const { theme, toggleTheme } = useTheme();

return (
  <div style={{
    background: theme === 'light' ? '#fff' : '#1a1a1a',
    color: theme === 'light' ? '#000' : '#fff',
  }}>
    <button onClick={toggleTheme}>Toggle Theme</button>
  </div>
);
```

---

## 🎯 EXAM TIPS

1. **Redux Thunks**: Always dispatch thunks, don't call functions directly
2. **Custom Hooks**: They must start with `use` and use React hooks inside
3. **Skeleton Loaders**: Use CSS animations for smooth shimmer effect
4. **Dynamic Forms**: Use `.map()` to render from config array
5. **Theme**: Use Context API for global state without Redux
6. **Error Handling**: Always show loading, error, and success states

---

## 📝 INTERVIEW QUESTIONS YOU MIGHT GET

1. **What's the difference between Redux and Context API?**
   - Redux: For complex state, time-travel debugging
   - Context: For theme, auth - simpler, less boilerplate

2. **Why use custom hooks?**
   - DRY: Don't repeat API fetching logic in every component

3. **How do async thunks work?**
   - Dispatch thunk → handles API call → updates store automatically

4. **Why skeleton loaders?**
   - Better UX than "Loading..." text, shows content structure

5. **What's the purpose of extraReducers?**
   - Handle async thunk states (pending, fulfilled, rejected)
