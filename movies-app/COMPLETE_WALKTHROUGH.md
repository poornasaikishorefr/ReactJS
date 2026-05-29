# 🎬 COMPLETE WALKTHROUGH - FROM SCRATCH

## How Everything Works Together in Your App

---

## **PART 1: APP INITIALIZATION**

### Step 1: index.js (Entry Point)

```javascript
// Wraps app with necessary providers
<ThemeProvider>           // ← Enables theme system
  <BrowserRouter>         // ← Enables routing
    <Provider store={store}> // ← Enables Redux
      <AppStateProvider>    // ← Your auth context
        <App />
      </AppStateProvider>
    </Provider>
  </BrowserRouter>
</ThemeProvider>
```

**What happens:**

- App now has access to theme, routing, Redux, and auth

---

## **PART 2: RENDERING HOMEPAGE**

### Step 2: App.js Routes to HomePage

```javascript
<Route path="/home" element={<HomePage />} />
```

### Step 3: HomePage.jsx Renders

```javascript
const HomePage = () => {
  const dispatch = useDispatch();
  const status = useSelector(getMoviesStatus);
  const movies = useSelector(selectAllMovies);

  // On mount, fetch movies
  useEffect(() => {
    if (status === "idle") {
      dispatch(getMovies()); // ← Starts Redux thunk
    }
  }, []);

  return (
    <>
      <Navbar />
      <Banner />
    
      {status === "loading" ? (
        // While loading, show skeleton
        <SkeletonCard /> // ← Shows shimmer animation
      ) : (
        // When loaded, show real content
        {Object.keys(movies).map(category => (
          <Row title={category} movies={movies[category]} />
        ))}
      )}
    </>
  );
};
```

**Flow:**

1. Component mounts
2. Dispatches Redux thunk `getMovies()`
3. Thunk status = "pending" → shows SkeletonCard with shimmer
4. API responds → status = "fulfilled"
5. Movies loaded into Redux store
6. Component re-renders with real data

---

## **PART 3: ADDING A MOVIE (Redux POST Request)**

### Step 4: User clicks "Add Movie" button in Navbar

```javascript
import AddMovieComponent from '../components/AddMovieComponent';

// In Navbar or separate page
<AddMovieComponent />
```

### Step 5: AddMovieComponent dispatches Redux

```
const AddMovieComponent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    rating: ''
  });

  const dispatch = useDispatch();
  const status = useSelector(getMoviesStatus);

  const handleAddMovie = (e) => {
    e.preventDefault();
    // Dispatch Redux thunk with form data
    dispatch(addMovie(formData)); // ← POST request happens here
  };

  return (
    <form onSubmit={handleAddMovie}>
      <input value={formData.title} onChange={...} />
      {/* other inputs */}
      <button type="submit">
        {status === 'loading' ? 'Adding...' : 'Add Movie'}
      </button>
    </form>
  );
};
```

### Step 6: Redux Thunk Handles POST

```javascript
// In movieSlice.js
export const addMovie = createAsyncThunk("movies/addMovie", async (movieData) => {
  // status → "pending"
  
  // Make POST request
  const response = await movieApi.post("/movies/add", movieData);
  
  // status → "fulfilled"
  return response.data;
});

// Handle in extraReducers
.addCase(addMovie.pending, (state) => {
  state.status = "loading"; // Button shows "Adding..."
})
.addCase(addMovie.fulfilled, (state, action) => {
  state.status = "success";
  // Movie added to backend
  // Component shows success message
})
.addCase(addMovie.rejected, (state, action) => {
  state.error = action.error.message;
  state.status = "failed"; // Show error message
})
```

**Flow:**

1. User submits form → dispatch(addMovie(data))
2. Redux state: pending
3. API POST request sent to backend
4. Backend creates movie
5. Redux state: fulfilled
6. Frontend shows success message

---

## **PART 4: CUSTOM HOOK FETCHING DATA**

### Step 7: Component uses custom hook

```javascript
import { useFetchData } from '../hooks/useFetchData';
import { movieRequests } from '../constants/requests';

const MovieList = () => {
  // Hook fetches data and returns exactly: { data, loading, error }
  const { data, loading, error } = useFetchData(movieRequests.fetchAllMovies);

  if (loading) return <SkeletonCard />;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {data.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};
```

### Step 8: Inside the Hook

```javascript
export const useFetchData = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // When component mounts or endpoint changes
    const fetch = async () => {
      try {
        // loading = true
        const response = await movieApi.get(endpoint);
        setData(response.data);
        // loading = false
      } catch (err) {
        // loading = false
        setError(err.message);
      }
    };

    if (endpoint) {
      fetch();
    }
  }, [endpoint]);

  // Return object component destructures
  return { data, loading, error };
};
```

**Flow:**

1. Component calls hook with endpoint
2. Hook triggers useEffect
3. API GET request made
4. Data arrives → component re-renders
5. Component shows data

---

## **PART 5: USING DYNAMIC FORM**

### Step 9: Create form config

```javascript
const movieFormConfig = [
  {
    name: 'title',
    type: 'text',
    label: 'Movie Title',
    required: true,
    placeholder: 'Enter movie title'
  },
  {
    name: 'category',
    type: 'select',
    label: 'Category',
    required: true,
    options: ['Action', 'Comedy', 'Drama', 'Horror']
  },
  {
    name: 'description',
    type: 'textarea',
    label: 'Description',
    rows: 5
  }
];
```

### Step 10: Use Dynamic Form component

```javascript
import DynamicForm from '../components/DynamicForm';

const AddMoviePage = () => {
  const handleSubmit = (values) => {
    // values = { title: '...', category: '...', description: '...' }
    dispatch(addMovie(values));
  };

  return (
    <DynamicForm
      config={movieFormConfig}
      onSubmit={handleSubmit}
      title="Add New Movie"
      submitButtonText="Add Movie"
    />
  );
};
```

### Step 11: DynamicForm renders fields

```javascript
const DynamicForm = ({ config, onSubmit }) => {
  const [values, setValues] = useState({});

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      onSubmit(values); // Pass values to parent
    }}>
      {config.map(field => (
        <div key={field.name}>
          <label>{field.label}</label>
        
          {field.type === 'select' && (
            <select value={values[field.name]} onChange={...}>
              {field.options.map(opt => <option>{opt}</option>)}
            </select>
          )}
        
          {field.type === 'textarea' && (
            <textarea value={values[field.name]} onChange={...} />
          )}
        
          {field.type === 'text' && (
            <input value={values[field.name]} onChange={...} />
          )}
        </div>
      ))}
      <button type="submit">Submit</button>
    </form>
  );
};
```

**Flow:**

1. Config array generates form fields dynamically
2. Each field maps to input/select/textarea based on type
3. User fills form
4. Submit calls onSubmit with all values
5. Parent component (AddMoviePage) receives values
6. Dispatch Redux action to save

---

## **PART 6: TOGGLING THEME**

### Step 12: User clicks theme toggle button

```javascript
// In Navbar
import ThemeToggle from './ThemeToggle';

<div className="nav_controls">
  <ThemeToggle />  // ← User clicks here
  <Avatar />
</div>
```

### Step 13: ThemeToggle triggers context

```javascript
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme(); // Get from context

  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
```

### Step 14: Context updates theme

```javascript
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'light'
  );

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme); // ← Save to localStorage
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### Step 15: Components use theme

```javascript
const MyComponent = () => {
  const { theme } = useTheme();

  return (
    <div style={{
      background: theme === 'dark' ? '#1a1a1a' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000'
    }}>
      Content changes based on theme
    </div>
  );
};
```

**Flow:**

1. User clicks theme toggle
2. Context updates theme state
3. All components re-render with new theme
4. localStorage saves new theme
5. On page refresh, theme is restored

---

## **COMPLETE FLOW DIAGRAM**

```
USER ACTION
    ↓
┌─────────────────────────────────────────────────────┐
│           REDUX FLOW (Complex State)                │
├─────────────────────────────────────────────────────┤
│ Component → dispatch(thunk) → API Call              │
│ status: idle → pending → fulfilled/rejected         │
│ useSelector gets new data → Component re-renders    │
└─────────────────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────────────────┐
│        CUSTOM HOOK FLOW (Data Fetching)             │
├─────────────────────────────────────────────────────┤
│ const { data, loading, error } = useFetchData()     │
│ useEffect makes API call                            │
│ Component re-renders with data                      │
└─────────────────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────────────────┐
│      DYNAMIC FORM FLOW (User Input)                 │
├─────────────────────────────────────────────────────┤
│ Config array generates form fields                  │
│ User fills form → handleSubmit → parent callback    │
│ Parent dispatches Redux action                      │
└─────────────────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────────────────┐
│      CONTEXT API FLOW (Theme)                       │
├─────────────────────────────────────────────────────┤
│ useTheme() gets theme from context                  │
│ toggleTheme updates context                         │
│ All consumers re-render with new theme              │
│ localStorage persists theme                         │
└─────────────────────────────────────────────────────┘
    ↓
UPDATED UI
```

---

## **LOADING STATES VISUALIZATION**

### Scenario 1: Fetch Movies on HomePage Load

```
1. Component mounts
   ↓
2. Redux status = "idle"
   ↓
3. dispatch(getMovies()) 
   ↓
4. Redux status = "pending"
   ↓
5. Show SkeletonCard (shimmer animation)
   ↓
6. API responds
   ↓
7. Redux status = "fulfilled"
   ↓
8. setMovies(data)
   ↓
9. Component re-renders with real data
```

### Scenario 2: Add Movie Form Submit

```
1. User fills form
   ↓
2. User clicks "Add Movie"
   ↓
3. handleSubmit validates form
   ↓
4. dispatch(addMovie(formData))
   ↓
5. Redux status = "pending"
   ↓
6. Button shows "Adding..."
   ↓
7. API POST request
   ↓
8. Redux status = "fulfilled"
   ↓
9. Show success message
   ↓
10. Reset form
```

---

## **KEY TAKEAWAYS**

### Redux (Complex State)

- Use for app-level state (movies, user data)
- Has loading, error states
- Centralized, predictable

### Custom Hooks (Reusable Logic)

- Use for API calls across multiple components
- Encapsulates useEffect logic
- Returns { data, loading, error }

### Dynamic Forms (Reusable UI)

- Use for multiple forms
- Config-driven
- Reduces code duplication

### Context API (Global UI State)

- Use for theme, auth, language
- Simpler than Redux
- Persists to localStorage

### Skeleton Loaders (Loading Experience)

- Shows while data fetches
- Shimmer animation
- Better UX

---

## **WHEN TO USE WHAT**

| Need                   | Use          | Why                  |
| ---------------------- | ------------ | -------------------- |
| Store API data         | Redux        | Organized, debugging |
| Fetch in 2+ components | Custom Hook  | DRY principle        |
| Multiple forms         | Dynamic Form | Reusable             |
| Theme/Auth             | Context API  | Lightweight          |
| Loading UI             | Skeleton     | Better UX            |

---

## **CHECKLIST FOR EXAM**

- [ ] Understand Redux thunks (pending/fulfilled/rejected)
- [ ] Know how to use useDispatch and useSelector
- [ ] Understand custom hooks (use prefix, return values)
- [ ] Know dynamic form config structure
- [ ] Know how to toggle theme and persist it
- [ ] Can explain why use each technology
- [ ] Can write code from scratch
- [ ] Understand error handling in all patterns
- [ ] Know loading states and when to show them
- [ ] Can integrate everything together

**Good luck with your exam! 🚀**
