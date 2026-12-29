# Breeze Assistant - Component-Based Architecture

## Component Structure

```
BreezeAssistant (Main Container)
├── BreezeHeader
│   ├── BreezeMenu
│   └── Close Button
├── Content Area (Dynamic)
│   ├── SuggestedPrompts (when no messages)
│   └── ChatMessages (when messages exist)
└── ChatInput
    ├── Textarea
    └── Export & Send Buttons
```

---

## Components Overview

### 1. **BreezeAssistant.tsx** (Main Component)
- **Purpose**: Main container component that orchestrates all sub-components
- **Responsibilities**:
  - Manages chat state (input, loading, menu)
  - Handles message sending logic
  - Integrates with `useChatStore` hook
  - Manages API communication with `/api/assistant/chat`
  - Controls conditional rendering of content

### 2. **BreezeHeader.tsx** (Header Component)
- **Purpose**: Displays header with Breeze branding and menu toggle
- **Props**:
  - `isBreezeMenuOpen`: boolean
  - `onToggleMenu`: () => void
  - `onMenuClick`: (menuId: string) => void
  - `onClose`: () => void
- **Integrates**: BreezeMenu component

### 3. **BreezeMenu.tsx** (Menu Component)
- **Purpose**: Dropdown menu for navigation options
- **Props**:
  - `isOpen`: boolean
  - `onMenuClick`: (menuId: string) => void
- **Menu Items**:
  - New Chat
  - Chats (History)
  - Artifacts
  - Projects
  - More

### 4. **ChatMessages.tsx** (Messages Display)
- **Purpose**: Renders conversation messages with auto-scroll
- **Props**:
  - `messages`: Message[] (from useChatStore)
  - `loading`: boolean
- **Features**:
  - Auto-scroll to latest message
  - Different styling for user vs assistant messages
  - Loading indicator

### 5. **SuggestedPrompts.tsx** (Empty State)
- **Purpose**: Shows suggested prompts when chat is empty
- **Props**:
  - `onPromptClick`: (prompt: string) => void
- **Suggested Prompts**:
  - Show me my recent contacts
  - What deals are in closing stage?
  - Who needs follow-up?
  - Summarize my pipeline

### 6. **ChatInput.tsx** (Input Form)
- **Purpose**: Text input form with send and export buttons
- **Props**:
  - `input`: string
  - `onInputChange`: (value: string) => void
  - `onSubmit`: (e: FormEvent<HTMLFormElement>) => void
  - `onKeyDown`: (e: KeyboardEvent<HTMLTextAreaElement>) => void
  - `onExport`: () => void
  - `loading`: boolean
  - `disabled`: boolean
- **Features**:
  - Multi-line textarea with Shift+Enter support
  - Export chat as JSON
  - Send button with loading state

---

## Data Flow

```
User Types Message
        ↓
ChatInput Component
        ↓
BreezeAssistant.sendMessage()
        ↓
API Call: POST /api/assistant/chat
        ↓
Add User Message to useChatStore
        ↓
Get AI Response
        ↓
Add Assistant Message to useChatStore
        ↓
ChatMessages Component Re-renders
        ↓
Auto-scroll to Latest Message
```

---

## Styling Pattern

All components use **Tailwind CSS** classes:
- **Colors**: Orange (500/600), Gray (100-900)
- **Spacing**: Consistent p-3, p-4, p-5 padding
- **Borders**: Gray-200 borders with rounded corners
- **Hover States**: Consistent hover effects (bg-gray-100, bg-orange-50, etc.)

---

## How to Use

### Import Main Component
```typescript
import { BreezeAssistant } from "@/components/breeze-assistant";

// Or import individual components
import { ChatMessages, SuggestedPrompts } from "@/components/breeze-assistant";
```

### Extend with New Features

If you need to add a new feature (e.g., Chat History):

1. **Create new component**: `ChatHistory.tsx`
2. **Add to BreezeAssistant**: Import and conditionally render
3. **Update BreezeMenu**: Add new menu item
4. **Handle in handleMenuClick**: Add menu action logic

---

## Future Enhancements

- [ ] Save chat conversations to database
- [ ] Load chat history
- [ ] Delete conversations
- [ ] Share conversations
- [ ] Pin important messages
- [ ] Search in chat history
- [ ] Create separate chat threads/projects
- [ ] Add typing indicators
- [ ] Add reaction emojis
