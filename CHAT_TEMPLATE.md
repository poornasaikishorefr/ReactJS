# Chat Application Template

## Redux Slices

**conversationSlice.js**
```javascript
initialState = {
  conversations: [
    { id: 1, participantId: 101, participantName: 'John', lastMessage: 'Hey!', unread: 2, timestamp: Date.now() },
    { id: 2, participantId: 102, participantName: 'Jane', lastMessage: 'How are you?', unread: 0, timestamp: Date.now() }
  ],
  currentConversation: null,
  status: 'idle'
}

createConversation: Start new chat
deleteConversation: Delete conversation
selectConversation: Open conversation
```

**messageSlice.js**
```javascript
initialState = {
  messages: {
    // conversationId: [{ id, sender, text, timestamp }]
    1: [
      { id: 1, sender: 'me', text: 'Hi there!', timestamp: Date.now() },
      { id: 2, sender: 'John', text: 'Hey!', timestamp: Date.now() }
    ]
  },
  status: 'idle'
}

addMessage: Send message
deleteMessage: Delete message
markAsRead: Mark conversation read
```

## Components

**ConversationList.jsx**
- List all conversations
- Show last message preview
- Unread badge
- Click to open conversation

**ChatWindow.jsx**
- Show all messages in conversation
- Scroll to bottom
- Different styling for sent/received

**MessageInput.jsx**
- Text input field
- Send button
- Emoji support (optional)

**UserCard.jsx**
- Show user info
- Online/offline status
- Last seen time

## Pages

**ChatPage.jsx** - Main chat screen with list + window
**ConversationDetailPage.jsx** - Full conversation

## Key Features
- Conversation history
- Unread message counter
- Last message preview
- Timestamp for messages
- Typing indicator (simulated)
- Search conversations

## Mock Data Approach
```javascript
// Since we don't have real backend:
const mockConversations = [...]
const mockMessages = {...}
// Use dispatch to simulate receiving messages
setTimeout(() => dispatch(addMessage(...)), 2000)
```

**Difficulty: MEDIUM-HARD** - Real-time message management complex
