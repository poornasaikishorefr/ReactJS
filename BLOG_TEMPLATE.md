# Blog Platform Template

## Redux Slices

**postSlice.js**
```javascript
initialState = {
  posts: [
    {
      id: 1,
      title: 'Learning React',
      content: 'React is awesome...',
      author: 'John',
      date: '2026-05-29',
      comments: [],
      likes: 5
    }
  ],
  status: 'idle'
}

addPost: Create new blog post
deletePost: Delete blog post
updatePost: Edit blog post
addComment: Add comment to post
```

## Components

**PostList.jsx** - Show all blog posts (cards)
**PostDetail.jsx** - Full post + comments
**CommentForm.jsx** - Add comment form
**CreatePostForm.jsx** - Create/Edit post form

## Pages

**HomePage.jsx** - List all posts
**PostDetailPage.jsx** - Single post + comments
**CreatePostPage.jsx** - Create new post
**AuthorPage.jsx** - Author's all posts

## Key Patterns
- Similar to social media but with longer content
- Dates and timestamps
- Comment threads
- Author pages

**Difficulty: MEDIUM-EASY** - Build 3rd or 4th
