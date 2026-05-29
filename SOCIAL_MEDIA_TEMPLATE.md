# Social Media App - Quick Start Template

## Files to Create

### 1. Redux Slices

**src/slices/postSlice.js**
```javascript
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const mockPosts = [
  { id: 1, author: 'John', content: 'Hello World!', likes: 0, comments: [], timestamp: new Date() },
  { id: 2, author: 'Jane', content: 'Learning React!', likes: 5, comments: [], timestamp: new Date() },
]

export const fetchPosts = createAsyncThunk('posts/fetch', async () => {
  await new Promise(r => setTimeout(r, 1000))
  return mockPosts
})

const postSlice = createSlice({
  name: 'posts',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    addPost: (state, action) => {
      state.items.unshift({...action.payload, id: Date.now(), likes: 0, comments: []})
    },
    likePost: (state, action) => {
      const post = state.items.find(p => p.id === action.payload)
      if(post) post.likes += 1
    },
    deletePost: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, state => { state.status = 'loading' })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.items = action.payload
        state.status = 'success'
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.error = action.error.message
        state.status = 'failed'
      })
  }
})

export const { addPost, likePost, deletePost } = postSlice.actions
export default postSlice.reducer
```

**src/slices/commentSlice.js**
```javascript
import { createSlice } from '@reduxjs/toolkit'

const commentSlice = createSlice({
  name: 'comments',
  initialState: { items: {} },
  reducers: {
    addComment: (state, action) => {
      const { postId, comment } = action.payload
      if(!state.items[postId]) state.items[postId] = []
      state.items[postId].push(comment)
    },
    deleteComment: (state, action) => {
      const { postId, commentId } = action.payload
      state.items[postId] = state.items[postId].filter(c => c.id !== commentId)
    }
  }
})

export const { addComment, deleteComment } = commentSlice.actions
export default commentSlice.reducer
```

### 2. Components

**src/components/PostCard.jsx**
```javascript
import React from 'react'
import { useDispatch } from 'react-redux'
import { likePost, deletePost } from '../slices/postSlice'

const PostCard = ({ post }) => {
  const dispatch = useDispatch()

  return (
    <div className="post-card">
      <h3>{post.author}</h3>
      <p>{post.content}</p>
      <div className="post-actions">
        <button onClick={() => dispatch(likePost(post.id))}>👍 Like ({post.likes})</button>
        <button onClick={() => dispatch(deletePost(post.id))}>🗑️ Delete</button>
      </div>
    </div>
  )
}

export default PostCard
```

### 3. Pages

**src/pages/FeedPage.jsx**
```javascript
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, addPost } from '../slices/postSlice'
import PostCard from '../components/PostCard'
import '../styles/Feed.css'

const FeedPage = () => {
  const dispatch = useDispatch()
  const { items, status } = useSelector(s => s.posts)
  const [newPost, setNewPost] = React.useState('')

  useEffect(() => {
    dispatch(fetchPosts())
  }, [dispatch])

  const handlePost = () => {
    if(newPost.trim()) {
      dispatch(addPost({
        author: localStorage.getItem('user') || 'Anonymous',
        content: newPost,
        timestamp: new Date()
      }))
      setNewPost('')
    }
  }

  return (
    <div className="feed-container">
      <div className="post-composer">
        <textarea 
          value={newPost} 
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="What's on your mind?"
        />
        <button onClick={handlePost}>Post</button>
      </div>

      <div className="feed">
        {status === 'loading' ? <p>Loading...</p> : items.map(post => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  )
}

export default FeedPage
```

## Key Pattern Differences from E-Commerce

- Use `addPost` reducer instead of API call
- Like functionality is simple increment
- Comments stored separately (optional)
- Social interaction focus (likes, comments, follows)

Build this after studying the ecommerce-app structure!
