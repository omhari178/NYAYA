# Design Documentation - NyayaAI

## Visual Design Overview

### Color Palette
```
Primary Blue:    #1e3a8a ████████
Secondary Blue:  #3b82f6 ████████
Gold:            #f59e0b ████████
Light Gold:      #fbbf24 ████████
White:           #ffffff ████████
Light Gray:      #f3f4f6 ████████
Gray:            #6b7280 ████████
Dark Gray:       #374151 ████████
```

---

## Page Layouts

### 1. Home Page

```
┌─────────────────────────────────────────────────────┐
│  ⚖️ NyayaAI    [Home] [Chat] [Demo] [About]        │ ← Navbar
├─────────────────────────────────────────────────────┤
│                                                     │
│         India's AI Legal First-Aid System          │ ← Hero
│    Get instant legal guidance powered by AI        │
│                                                     │
│         [Start Legal Consultation]                 │
│                                                     │
├─────────────────────────────────────────────────────┤
│              Why Choose NyayaAI?                   │
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────┐│
│  │    🔍    │  │    🌐    │  │    📝    │  │  🤝 ││ ← Features
│  │   RAG    │  │  Multi-  │  │   FIR    │  │ NGO ││
│  │ Verified │  │ language │  │Generator │  │Supp.││
│  └──────────┘  └──────────┘  └──────────┘  └─────┘│
└─────────────────────────────────────────────────────┘
```

### 2. Chat Page

```
┌─────────────────────────────────────────────────────┐
│  ⚖️ NyayaAI    [Home] [Chat] [Demo] [About]        │
├──────────┬──────────────────────────────────────────┤
│ Topics   │                                          │
│          │         💬 Start a conversation          │
│ 🏠 Prop. │      Ask any legal question to get      │
│ 👨👩👧 Fam. │              started                    │
│ 💼 Empl. │                                          │
│ 🚗 Traff.│                                          │
│ 📄 Cons. │                                          │
│ 🏢 Busin.│                                          │
│          │                                          │
├──────────┴──────────────────────────────────────────┤
│  [Type your question here...]              [➤]     │
└─────────────────────────────────────────────────────┘
```

### 3. Chat Page (With Messages)

```
┌─────────────────────────────────────────────────────┐
│  ⚖️ NyayaAI    [Home] [Chat] [Demo] [About]        │
├──────────┬──────────────────────────────────────────┤
│ Topics   │                                          │
│          │  What is Section 420?        ┌─────────┐│
│ 🏠 Prop. │                              │  User   ││
│ 👨👩👧 Fam. │                              └─────────┘│
│ 💼 Empl. │                                          │
│ 🚗 Traff.│  ┌────────────────────────────────────┐ │
│ 📄 Cons. │  │ Section 420 - IPC    [Conf: 85%]  │ │
│ 🏢 Busin.│  │ ─────────────────────────────────  │ │
│          │  │ 📋 Explanation                     │ │
│          │  │ This section deals with...         │ │
│          │  │                                    │ │
│          │  │ ✅ Steps to Take                   │ │
│          │  │ 1. File a complaint...             │ │
│          │  │ 2. Gather documents...             │ │
│          │  │ ⚠️ AI-generated legal info...      │ │
│          │  └────────────────────────────────────┘ │
├──────────┴──────────────────────────────────────────┤
│  [Type your question here...]              [➤]     │
└─────────────────────────────────────────────────────┘
```

### 4. Demo Page

```
┌─────────────────────────────────────────────────────┐
│  ⚖️ NyayaAI    [Home] [Chat] [Demo] [About]        │
├─────────────────────────────────────────────────────┤
│              Demo Scenarios                         │
│   Explore how NyayaAI responds to common legal     │
│                  situations                         │
├──────────┬──────────────────────────────────────────┤
│ Select:  │                                          │
│          │  Question: I was caught driving without │
│ [🚗 Traf]│            a license                     │
│  🏠 Land │                                          │
│  💼 Work │  ┌────────────────────────────────────┐ │
│          │  │ Section 181 - MV Act  [Conf: 92%] │ │
│          │  │ ─────────────────────────────────  │ │
│          │  │ 📋 Explanation                     │ │
│          │  │ Driving without a valid license... │ │
│          │  │                                    │ │
│          │  │ ✅ Steps to Take                   │ │
│          │  │ 1. Pay the challan fine...         │ │
│          │  │ 2. Apply for license...            │ │
│          │  │ ⚠️ AI-generated legal info...      │ │
│          │  └────────────────────────────────────┘ │
└──────────┴──────────────────────────────────────────┘
```

### 5. About Page

```
┌─────────────────────────────────────────────────────┐
│  ⚖️ NyayaAI    [Home] [Chat] [Demo] [About]        │
├─────────────────────────────────────────────────────┤
│                                                     │
│              About NyayaAI                         │
│    Democratizing legal knowledge through AI        │
│                                                     │
│  ┌───────────────────────────────────────────────┐ │
│  │ 🎯 Our Mission                                │ │
│  │ NyayaAI aims to bridge the gap between...    │ │
│  └───────────────────────────────────────────────┘ │
│                                                     │
│  ┌───────────────────────────────────────────────┐ │
│  │ 🤖 How It Works                               │ │
│  │ Our system uses RAG to provide responses...  │ │
│  └───────────────────────────────────────────────┘ │
│                                                     │
│  ┌───────────────────────────────────────────────┐ │
│  │ ⚖️ Legal Disclaimer                           │ │
│  │ NyayaAI provides general legal information...│ │
│  └───────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

---

## Component Designs

### LawCard Component
```
┌────────────────────────────────────────────────┐
│ Section 420 - IPC          [Confidence: 85%]  │ ← Gradient Header
├────────────────────────────────────────────────┤
│                                                │
│ 📋 Explanation                                 │
│ This section deals with cheating and           │
│ dishonestly inducing delivery of property...   │
│                                                │
│ ✅ Steps to Take                               │
│ 1. File a complaint at nearest police station │
│ 2. Gather all relevant documents and evidence │
│ 3. Consult with a criminal lawyer             │
│ 4. Follow up on the investigation progress    │
│                                                │
├────────────────────────────────────────────────┤
│ ⚠️ This is AI-generated legal information.    │ ← Disclaimer
│    Please consult a qualified lawyer...        │
└────────────────────────────────────────────────┘
```

### Confidence Badge Variants
```
High (80-100):   ┌─────────────────┐
                 │ Confidence 92%  │ Green
                 └─────────────────┘

Medium (60-79):  ┌─────────────────┐
                 │ Confidence 75%  │ Yellow
                 └─────────────────┘

Low (0-59):      ┌─────────────────┐
                 │ Confidence 45%  │ Red
                 └─────────────────┘
```

### Message Bubbles
```
User Message:
                              ┌──────────────────┐
                              │ What is Sec 420? │ Blue
                              └──────────────────┘

AI Message (Simple):
┌──────────────────────────────┐
│ Section 420 deals with...   │ White with gold border
└──────────────────────────────┘

AI Message (LawCard):
┌────────────────────────────────────────┐
│ [Full LawCard Component Rendered Here] │
└────────────────────────────────────────┘
```

---

## Responsive Behavior

### Desktop (1200px+)
- Full sidebar visible
- Wide chat area
- 4-column feature grid
- Spacious padding

### Tablet (768px - 1199px)
- Sidebar remains visible
- 2-column feature grid
- Adjusted padding

### Mobile (< 768px)
- Sidebar becomes horizontal scrollable
- 1-column feature grid
- Compact navbar
- Reduced padding
- Stacked layouts

---

## Animation & Interactions

### Hover Effects
- **Buttons**: Scale(1.05) + shadow increase
- **Cards**: TranslateY(-4px) + shadow
- **Links**: Background color change
- **Topics**: TranslateX(5px) + color change

### Transitions
- Duration: 0.3s
- Easing: ease-in / ease-out
- Properties: transform, background, color, box-shadow

### Message Animations
- Fade in from bottom
- Smooth scroll to latest message
- Typing indicator (future enhancement)

---

## Typography

### Font Family
```
-apple-system, BlinkMacSystemFont, 'Segoe UI', 
'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell'
```

### Font Sizes
- Hero Title: 3rem (2rem mobile)
- Page Title: 2.5rem (2rem mobile)
- Section Title: 1.5rem
- Body: 1rem
- Small: 0.9rem

### Font Weights
- Bold: 700
- Semibold: 600
- Medium: 500
- Regular: 400

---

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast ratios meet WCAG AA
- Responsive text sizing

---

## Future Design Enhancements

1. **Dark Mode**: Toggle between light/dark themes
2. **Language Selector**: Dropdown in navbar
3. **Voice Input**: Microphone button in InputBox
4. **Loading States**: Skeleton screens and spinners
5. **Toast Notifications**: Success/error messages
6. **Profile Menu**: User avatar and settings
7. **Chat History**: Sidebar with past conversations
8. **Export Options**: Download chat as PDF
