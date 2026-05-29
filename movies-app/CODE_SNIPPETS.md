# 💻 QUICK REFERENCE - COPY-PASTE CODE SNIPPETS

## REDUX TOOLKIT PATTERN

```javascript
// Step 1: Create Slice
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../constants/axios";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const response = await api.get("/users");
  return response.data;
});

export const addUser = createAsyncThunk("users/add", async (userData) => {
  const response = await api.post("/users/add", userData);
  return response.data;
});

const initialState = {
  users: [],
  status: "idle", // "idle" | "loading" | "success" | "failed"
  error: null
};

const userSlice = createSlice({
  name: "users",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.status = "success";
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.error.message;
        state.status = "failed";
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
        state.status = "success";
      });
  }
});

export const selectUsers = (state) => state.users.users;
export const getStatus = (state) => state.users.status;
export default userSlice.reducer;

// Step 2: Add to Store
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";

export const store = configureStore({
  reducer: {
    users: userReducer
  }
});

// Step 3: Use in Component
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser, selectUsers, getStatus } from "../slices/userSlice";

const UserComponent = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);
  const status = useSelector(getStatus);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  const handleAdd = (userData) => {
    dispatch(addUser(userData));
  };

  return (
    <div>
      {status === "loading" && <p>Loading...</p>}
      {users.map(user => <div key={user.id}>{user.name}</div>)}
      <button onClick={() => handleAdd({name: "John"})}>Add User</button>
    </div>
  );
};
```

---

## CUSTOM HOOK PATTERN

```javascript
// Creating Custom Hook
import { useState, useEffect } from 'react';
import { api } from '../constants/axios';

export const useFetchData = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!endpoint) {
      setLoading(false);
      return;
    }

    const fetch = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get(endpoint);
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [endpoint]);

  return { data, loading, error };
};

// Using Custom Hook
const MovieList = () => {
  const { data: movies, loading, error } = useFetchData('/movies');

  if (loading) return <div>Loading movies...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {movies.map(movie => <div key={movie.id}>{movie.title}</div>)}
    </div>
  );
};
```

---

## SKELETON LOADER PATTERN

```javascript
// SkeletonCard.jsx
const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-title"></div>
      <div className="skeleton-description"></div>
    </div>
  );
};

// SkeletonCard.css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.skeleton-card { background: #222; padding: 12px; }
.skeleton-image {
  background: linear-gradient(90deg, #333 25%, #444 50%, #333 75%);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
  height: 250px;
}

// Usage
import SkeletonCard from './SkeletonCard';

const Page = () => {
  const { data, loading } = useFetchData('/api/movies');

  return (
    <div>
      {loading ? (
        <>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </>
      ) : (
        data.map(item => <Card key={item.id} item={item} />)
      )}
    </div>
  );
};
```

---

## DYNAMIC FORM PATTERN

```javascript
// DynamicForm.jsx
const DynamicForm = ({ config, onSubmit, submitButtonText = 'Submit' }) => {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate
    const newErrors = {};
    config.forEach(field => {
      if (field.required && !values[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });
    
    if (Object.keys(newErrors).length === 0) {
      onSubmit(values);
    }
    setErrors(newErrors);
  };

  return (
    <form onSubmit={handleSubmit}>
      {config.map(field => (
        <div key={field.name}>
          <label>{field.label} {field.required && '*'}</label>
          
          {field.type === 'textarea' ? (
            <textarea
              name={field.name}
              value={values[field.name] || ''}
              onChange={handleChange}
              rows={field.rows || 4}
            />
          ) : field.type === 'select' ? (
            <select name={field.name} value={values[field.name] || ''} onChange={handleChange}>
              <option value="">Select {field.label}</option>
              {field.options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              name={field.name}
              value={values[field.name] || ''}
              onChange={handleChange}
            />
          )}
          
          {errors[field.name] && <span className="error">{errors[field.name]}</span>}
        </div>
      ))}
      <button type="submit">{submitButtonText}</button>
    </form>
  );
};

// Usage
const MyForm = () => {
  const config = [
    { name: 'name', type: 'text', label: 'Name', required: true },
    { name: 'email', type: 'email', label: 'Email', required: true },
    { name: 'category', type: 'select', label: 'Category', 
      options: ['Tech', 'Business', 'Lifestyle'] },
    { name: 'message', type: 'textarea', label: 'Message' }
  ];

  return (
    <DynamicForm
      config={config}
      onSubmit={(data) => console.log(data)}
      submitButtonText="Send"
    />
  );
};
```

---

## THEME CONTEXT PATTERN

```javascript
// ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'light'
  );

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

// index.js - Setup
import { ThemeProvider } from './context/ThemeContext';

root.render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

// Usage in Component
const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header style={{
      background: theme === 'dark' ? '#1a1a1a' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000'
    }}>
      <h1>My App</h1>
      <button onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </header>
  );
};
```

---

## HOOKS QUICK REFERENCE

### useState - Managing State
```javascript
const [count, setCount] = useState(0);
setCount(count + 1); // Update state
```

### useEffect - Side Effects
```javascript
useEffect(() => {
  // Runs after component renders
  fetchData();
}, [dependency]); // Runs when dependency changes
```

### useContext - Access Context
```javascript
const { theme, toggleTheme } = useContext(ThemeContext);
// Or use custom hook:
const { theme, toggleTheme } = useTheme();
```

### useReducer - Complex State
```javascript
const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: 'INCREMENT' });
```

### useCallback - Memoize Function
```javascript
const memoizedFn = useCallback(() => {
  doSomething(a, b);
}, [a, b]); // Only recreates if a or b changes
```

### useMemo - Memoize Value
```javascript
const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b);
}, [a, b]);
```

---

## IMPORT PATTERNS

```javascript
// Redux
import { useDispatch, useSelector } from 'react-redux';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// React Router
import { useNavigate, useParams, useLocation } from 'react-router-dom';

// React
import { useState, useEffect, useContext, useReducer, useCallback, useMemo } from 'react';

// Context
import { createContext, useContext } from 'react';
```

---

## COMMON PATTERNS

### Error Handling
```javascript
try {
  const response = await api.post('/endpoint', data);
  setData(response.data);
} catch (error) {
  setError(error.response?.data?.message || error.message);
} finally {
  setLoading(false);
}
```

### Conditional Rendering
```javascript
// If-else style
if (loading) return <Spinner />;
if (error) return <Error />;
return <Content />;

// Ternary
return loading ? <Spinner /> : error ? <Error /> : <Content />;

// Logical &&
return <div>{loading && <Spinner />}</div>;
```

### Array Operations
```javascript
// Map
newArray = array.map(item => ({ ...item, active: true }));

// Filter
filtered = array.filter(item => item.active);

// Find
found = array.find(item => item.id === 5);

// Sort
sorted = array.sort((a, b) => a.name.localeCompare(b.name));
```

### Object Operations
```javascript
// Spread operator
newObj = { ...oldObj, newKey: 'value' };

// Destructuring
const { name, email } = user;
const { name, ...rest } = user; // Get rest
```
