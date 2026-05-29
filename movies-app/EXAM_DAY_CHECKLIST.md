# 📋 EXAM DAY CHECKLIST & FINAL PREP

## 🕐 2 HOURS BEFORE EXAM

- [ ] Eat something light (brain needs fuel!)
- [ ] Drink water (stay hydrated)
- [ ] Use bathroom (no interruptions!)
- [ ] Close all unnecessary browser tabs
- [ ] Have your notes/docs open but not visible during exam
- [ ] Ensure good lighting
- [ ] Phone on silent
- [ ] Check internet connection
- [ ] Have a pen and paper ready (for notes during exam)

---

## 📚 STUDY PLAN (If You Have Time)

### **15 Minutes Before Exam**
Read in this order:
1. QUICK_REFERENCE.md (1-2 mins per section)
2. Skim INTERVIEW_QA.md (look for answers)
3. Review CODE_SNIPPETS.md (key patterns)

### **5 Minutes Before Exam**
- [ ] Close all study materials
- [ ] Deep breath
- [ ] Remember: You know this!
- [ ] Focus on what you LEARNED, not what you forgot

---

## 🎯 DURING EXAM - APPROACH

### **For Each Task (in order):**

1. **Read the requirement carefully** (2 mins)
   - What exactly is being asked?
   - What should the output be?
   - What are the constraints?

2. **Plan before coding** (2 mins)
   - What files do I need?
   - What imports are needed?
   - What's the flow?

3. **Code step by step** (15-20 mins per task)
   - Write one piece at a time
   - Test after each step
   - Check for errors

4. **Review and refactor** (2 mins)
   - Remove console.log for submission
   - Add comments for complex logic
   - Check variable names

5. **Test thoroughly** (5 mins)
   - Does it work?
   - Check error scenarios
   - Test on mobile view if possible

---

## 📝 FOR EACH TASK - WHAT TO INCLUDE

### **TASK 1: Redux Toolkit POST Request**
✅ Must include:
- [ ] createAsyncThunk function
- [ ] extraReducers handling pending/fulfilled/rejected
- [ ] useDispatch in component
- [ ] useSelector for status
- [ ] Loading indicator while posting
- [ ] Error handling

❌ Don't forget:
- Return statement in thunk
- Status update in each case
- Action payload in fulfilled

### **TASK 2: Custom Hook useFetchData**
✅ Must include:
- [ ] useState for data, loading, error
- [ ] useEffect to fetch data
- [ ] Dependency array
- [ ] Try-catch for error handling
- [ ] Return { data, loading, error }
- [ ] Usage in component showing all 3 values

❌ Don't forget:
- Check if endpoint exists before fetching
- Set loading to false in finally
- Cleanup if needed

### **TASK 3: Skeleton Loader**
✅ Must include:
- [ ] SkeletonCard component
- [ ] CSS animation (shimmer)
- [ ] @keyframes animation
- [ ] Conditional rendering in component
- [ ] Show while loading
- [ ] Multiple skeletons show

❌ Don't forget:
- Animation should loop infinitely
- Looks like actual content structure
- Gradient colors for dark theme

### **TASK 4: Dynamic Form**
✅ Must include:
- [ ] Config array as prop
- [ ] Maps config to render fields
- [ ] handleChange for input
- [ ] handleSubmit for form
- [ ] Form validation
- [ ] Error messages
- [ ] Multiple field types (text, select, textarea, etc.)

❌ Don't forget:
- Save form values in state
- Validate required fields
- Error messages show below field
- Reset form after submit

### **TASK 5: Dark/Light Theme**
✅ Must include:
- [ ] createContext and useContext
- [ ] ThemeProvider component
- [ ] useTheme custom hook
- [ ] toggleTheme function
- [ ] localStorage persistence
- [ ] Theme toggle button
- [ ] Components using theme

❌ Don't forget:
- Persist to localStorage
- Check system preference as default
- All components get new colors
- Toggle button shows current theme

---

## ✍️ DOCUMENTATION REQUIREMENTS

### What to Submit:
- [ ] **Redux files**: movieSlice.js + usage in component
- [ ] **Hook file**: useFetchData.js + usage in component
- [ ] **Skeleton files**: Component + CSS + usage
- [ ] **Form files**: Component + CSS
- [ ] **Theme files**: Context + Toggle + usage

### What to Document:
- [ ] Comments explaining complex logic
- [ ] How each file is used
- [ ] Why you chose each technology
- [ ] How features integrate

### Format:
- [ ] Code is well-formatted (proper indentation)
- [ ] Variables are descriptive (not x, y, data1)
- [ ] Functions are single-responsibility
- [ ] No console.logs in final submission
- [ ] No commented-out code

---

## 🐛 COMMON MISTAKES TO AVOID

| Mistake | Fix |
|---------|-----|
| Thunk returns undefined | Remember to `return response.data` |
| Status name mismatch | Check exact status names: "idle", "loading", "success" |
| Hook doesn't re-render | Check dependency array in useEffect |
| Form values not updating | Use controlled component pattern |
| Theme not persisting | Save to localStorage, not just state |
| Skeleton keeps showing | Check conditional: `status === "loading"` |
| No validation in form | Add required field checks |
| Context not accessible | Wrap app with Provider at top level |

---

## 🧪 TEST CHECKLIST AFTER EACH TASK

### Redux Task - Test:
```javascript
1. Click add button
   ✓ Form appears
2. Fill form and click submit
   ✓ Button shows "Adding..."
   ✓ No error in console
3. Wait for response
   ✓ Success message shows
   ✓ Form resets
   ✓ Movie added (check console)
```

### Custom Hook - Test:
```javascript
1. Open component using hook
   ✓ Shows "Loading..."
   ✓ Data loads
   ✓ Shows actual content
2. Check network tab
   ✓ GET request made
   ✓ Response received
3. Refresh page
   ✓ Data loads again (fresh API call)
```

### Skeleton - Test:
```javascript
1. Go to home page
   ✓ Skeleton shows first
   ✓ Shimmer animation works
2. Wait
   ✓ After ~2 seconds, real content appears
3. Check DevTools
   ✓ No errors
   ✓ Smooth transition
```

### Form - Test:
```javascript
1. Load component
   ✓ Form appears with all fields
2. Don't fill required field, click submit
   ✓ Error message shows
3. Fill all required fields
   ✓ Submit button enabled
4. Click submit
   ✓ Form data logged/submitted
   ✓ Form resets
```

### Theme - Test:
```javascript
1. Load app
   ✓ Light theme by default
   ✓ All text readable
2. Click theme toggle
   ✓ App turns dark
   ✓ All elements update
3. Refresh page
   ✓ Dark theme persists
4. Check localStorage
   ✓ 'theme' key exists
   ✓ Value is 'dark'
```

---

## 📱 RESPONSIVENESS CHECK

Before submitting, test on mobile:
- [ ] Open DevTools (F12)
- [ ] Toggle device toolbar (Ctrl+Shift+M)
- [ ] Check at 375px width
- [ ] All elements visible
- [ ] No horizontal scroll
- [ ] Buttons clickable
- [ ] Text readable
- [ ] Images scale properly

---

## 🎤 IF PROFESSOR ASKS DURING EXAM

### What is Redux Thunk?
"Async action handler that lets me make API calls. Before response, state is 'pending'. After, it's 'fulfilled' or 'rejected'."

### Why not use Redux for theme?
"Theme is UI state, not app state. Context API is lighter, perfect for this. Also, no need for Redux middleware overhead."

### How does custom hook work?
"It's a JavaScript function using React hooks. Encapsulates logic (API call) so I can reuse it in multiple components without duplicating code."

### Why skeleton loader?
"Better UX. Instead of 'Loading...' text, shows content structure while data loads. Reduces perceived load time."

### Why config for form?
"One component, multiple forms. If I need to change fields, I just change config, not component code. DRY principle."

---

## ⏰ TIME MANAGEMENT

### Ideal Timing:
- **Redux Task**: 20 mins (thunk + component)
- **Custom Hook**: 15 mins (hook + usage)
- **Skeleton**: 15 mins (component + styles)
- **Form**: 20 mins (component + validation)
- **Theme**: 15 mins (context + toggle)
- **Testing & Cleanup**: 15 mins
- **Buffer**: 10 mins

**Total: ~90 minutes**

If running out of time:
1. Redux & Hook (must have) - 25 mins
2. Skeleton (easy animations) - 10 mins
3. Form (reuse code) - 20 mins
4. Theme (quick setup) - 15 mins

---

## 💪 MENTAL PREPARATION

### Remember:
1. **You've done this before** - All features are already coded!
2. **You have documentation** - References available if needed
3. **Take it one step at a time** - Don't overwhelm yourself
4. **Test as you go** - Small wins build confidence
5. **It's okay to Google** - (Unless professor says no internet)

### If You Get Stuck:
1. **Read the error message carefully** - It tells you what's wrong
2. **Check your imports** - Most errors are import-related
3. **Check your syntax** - Missing comma, semicolon, bracket?
4. **Check your logic** - Is the if condition right?
5. **Ask for clarification** - If not sure, ask professor

### Confidence Boosters:
✅ You learned Redux from scratch
✅ You learned custom hooks
✅ You learned animations
✅ You learned forms
✅ You learned Context API
✅ You have working code
✅ You have documentation
✅ You have test cases
✅ You're prepared!

---

## 📊 SELF-ASSESSMENT

Before exam, rate yourself 1-10:

### Redux Understanding:
Current: __/10  (Target: 8/10)
Plan to improve: _________________

### Hooks Understanding:
Current: __/10  (Target: 8/10)
Plan to improve: _________________

### CSS Animations:
Current: __/10  (Target: 7/10)
Plan to improve: _________________

### Form Handling:
Current: __/10  (Target: 8/10)
Plan to improve: _________________

### Theme Implementation:
Current: __/10  (Target: 7/10)
Plan to improve: _________________

---

## 🎓 IF SUBMITTING CODE

**What Professor Wants to See:**
1. ✅ Code works
2. ✅ Code is clean (no mess)
3. ✅ Code is commented (complex parts explained)
4. ✅ Code is organized (proper file structure)
5. ✅ Features work (test them!)
6. ✅ Documentation (explain your choices)

**What Professor Doesn't Want:**
1. ❌ Broken code with errors
2. ❌ Messy code, hard to read
3. ❌ No comments, no explanation
4. ❌ All code in one file
5. ❌ Features not working
6. ❌ No documentation

---

## 🚀 EXAM PSYCHOLOGY

### Stay Calm:
- This is what you prepared for
- You've learned all concepts
- Your code already works
- Just replicate in exam

### Stay Focused:
- One task at a time
- Don't rush
- Don't compare with others
- Do your best

### Stay Healthy:
- Take bathroom break if needed
- Stretch every 30 mins
- Stay hydrated
- Take deep breaths

---

## 📞 EMERGENCY CONTACTS

If stuck during exam:
1. **Read the error message** - Often self-explanatory
2. **Check documentation** - All patterns are there
3. **Review CODE_SNIPPETS.md** - Has working code
4. **Ask professor** - It's okay to ask for clarification!

---

## 🎉 FINAL WORDS

**You are ready!**

You have:
✅ Concepts understood
✅ Code implemented
✅ Examples to follow
✅ Documentation prepared
✅ Test cases ready
✅ Confidence built

**Trust yourself. You got this!**

Go ace that exam! 🚀💪

---

### ✨ ONE LAST THING

Before you submit, take a screenshot or note of:
- All files created
- All tests passing
- Console clean
- No errors

This is proof you did the work!

**Good luck, and remember: This is just the beginning. These are the skills that will make you a great developer!**

💪 You've got this! 🚀
