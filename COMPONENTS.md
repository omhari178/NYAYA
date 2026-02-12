# Component Documentation

## Components Overview

### 1. Navbar
**Location**: `src/components/Navbar.jsx`

**Purpose**: Main navigation bar with logo and page links

**Props**: None (uses React Router's useLocation hook)

**Features**:
- Sticky positioning
- Active link highlighting
- Responsive design
- Smooth hover animations

---

### 2. ChatWindow
**Location**: `src/components/ChatWindow.jsx`

**Purpose**: Scrollable container for chat messages

**Props**:
- `messages` (Array): Array of message objects

**Features**:
- Auto-scroll to latest message
- Empty state display
- Smooth animations

---

### 3. MessageBubble
**Location**: `src/components/MessageBubble.jsx`

**Purpose**: Individual message display (user or AI)

**Props**:
- `message` (Object): Message object with type, content, and optional data

**Message Types**:
- `user`: Right-aligned blue bubble
- `ai`: Left-aligned white bubble with optional LawCard

---

### 4. InputBox
**Location**: `src/components/InputBox.jsx`

**Purpose**: Fixed bottom input field with send button

**Props**:
- `onSend` (Function): Callback when message is sent

**Features**:
- Auto-clear after send
- Disabled state when empty
- Enter key submission
- Smooth transitions

---

### 5. LawCard
**Location**: `src/components/LawCard.jsx`

**Purpose**: Structured legal response display

**Props**:
- `data` (Object): Legal information object

**Data Structure**:
```javascript
{
  section: "Section name",
  explanation: "Detailed explanation",
  steps: ["Step 1", "Step 2", ...],
  confidence: 85
}
```

**Features**:
- Gradient header
- Confidence badge
- Steps list
- Disclaimer footer

---

### 6. ConfidenceBadge
**Location**: `src/components/ConfidenceBadge.jsx`

**Purpose**: Display AI confidence score

**Props**:
- `score` (Number): Confidence percentage (0-100)

**Color Coding**:
- High (80-100): Green
- Medium (60-79): Yellow
- Low (0-59): Red

---

### 7. DisclaimerFooter
**Location**: `src/components/DisclaimerFooter.jsx`

**Purpose**: Legal disclaimer display

**Props**: None

**Features**:
- Warning icon
- Yellow background
- Consistent messaging

---

## Pages Overview

### 1. Home
**Location**: `src/pages/Home.jsx`

**Sections**:
- Hero with CTA button
- Features grid (4 cards)

**Navigation**: CTA button routes to /chat

---

### 2. Chat
**Location**: `src/pages/Chat.jsx`

**Layout**:
- Left sidebar with topics
- Main chat area
- Fixed input box

**State**:
- `messages`: Array of chat messages

**Features**:
- Topic quick-select
- Simulated AI responses
- Responsive sidebar

---

### 3. Demo
**Location**: `src/pages/Demo.jsx`

**Features**:
- 3 pre-built scenarios
- Interactive selection
- Full LawCard responses

**Scenarios**:
1. Traffic Violation
2. Landlord Dispute
3. Workplace Harassment

---

### 4. About
**Location**: `src/pages/About.jsx`

**Sections**:
- Mission
- How It Works
- Legal Disclaimer
- Vision

**Layout**: Card-based information display

---

## Styling Guidelines

### Color Variables
```css
--primary-blue: #1e3a8a
--secondary-blue: #3b82f6
--gold: #f59e0b
--light-gold: #fbbf24
--white: #ffffff
--light-gray: #f3f4f6
--gray: #6b7280
--dark-gray: #374151
```

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1199px
- Desktop: 1200px+

### Animation Standards
- Transition duration: 0.3s
- Easing: ease-in / ease-out
- Hover transforms: translateY(-4px) or scale(1.05)

---

## Usage Examples

### Adding a new message to Chat
```javascript
const newMessage = {
  type: 'user',
  content: 'My question here'
}
setMessages([...messages, newMessage])
```

### Creating an AI response with LawCard
```javascript
const aiResponse = {
  type: 'ai',
  data: {
    section: 'Section 420 - IPC',
    explanation: 'Details here...',
    steps: ['Step 1', 'Step 2'],
    confidence: 85
  }
}
```

### Simple text AI response
```javascript
const aiResponse = {
  type: 'ai',
  content: 'Simple text response'
}
```
