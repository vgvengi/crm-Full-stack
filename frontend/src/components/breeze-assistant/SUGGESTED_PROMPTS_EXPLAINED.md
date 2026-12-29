# SuggestedPrompts Component - Detailed Explanation

## Overview
This component displays suggested prompts, quick actions, and handles modal interactions for the Breeze Assistant. It's the first screen users see when they open the chat.

---

## 1. IMPORTS

```typescript
import { useState } from "react";                    // React hook for state management
import { IoArrowForward } from "react-icons/io5";    // Arrow icon from react-icons
import sparkleIcon from "../../assets/sparkle-icon.svg"; // SVG image asset
import { LuLightbulb, LuClipboardList, ... } from "react-icons/lu"; // Multiple icons
import QuickActionModal from "./QuickActionModal";   // Modal component
```

**What it does:** Imports React hooks, UI icons, and the modal component needed.

---

## 2. DATA STRUCTURES

### **A. suggestedActions Array** (Lines 13-28)

```typescript
const suggestedActions = [
  {
    id: "action-1",
    icon: IoArrowForward,      // React icon component
    text: "Work my 1 new lead",  // Display text
  },
  // ... more actions
];
```

**Purpose:** Shows the "Suggested" section with arrow icons and action text.

**Used where:** Renders the list of 3 suggested actions (Work my 1 new lead, Manage contacts, etc.)

---

### **B. quickActionOptions Object** (Lines 30-80)

```typescript
const quickActionOptions: Record<string, { label: string; icon: string; options: Array<{ id: string; text: string }> }> = {
  summarize: {
    label: "Summarize",         // Button label
    icon: "📋",                 // Emoji icon
    options: [
      { id: "sum-1", text: "Catch me up on my 3 contacts" },
      { id: "sum-2", text: "Summarize my 1 new lead" },
      { id: "sum-3", text: "Summarize my contacts list" },
    ],
  },
  create: { ... },              // Similar structure
  "how-do-i": { ... },          // Similar structure
  meetings: { ... },            // Similar structure
};
```

**Purpose:** Maps quick action IDs to their modal content.

**Structure breakdown:**
- **Key** (e.g., "summarize"): Identifier for the action
- **label**: Display name on button
- **icon**: Emoji to show on button
- **options**: Array of sub-options that appear in modal

**Example flow:**
1. User clicks "Summarize" button
2. `selectedAction` becomes "summarize"
3. Component looks up `quickActionOptions["summarize"]`
4. Modal displays the 3 options for summarize

---

### **C. quickActionsConfig Array** (Lines 82-87)

```typescript
const quickActionsConfig = [
  { id: "summarize", label: "Summarize", icon: LuClipboardList },
  { id: "create", label: "Create", icon: LuPlus },
  { id: "how-do-i", label: "How do I", icon: LuCircleHelp },
  { id: "meetings", label: "Meetings", icon: LuCalendar },
];
```

**Purpose:** Configuration for the 4 quick action buttons at the bottom.

**Keys:**
- **id**: Must match a key in `quickActionOptions`
- **label**: Button text
- **icon**: React icon component (not emoji, actual React component)

---

## 3. TYPE DEFINITIONS

```typescript
type SuggestedPromptsProps = {
  onPromptClick: (prompt: string) => void;  // Callback when user clicks a prompt
  userName?: string;                         // Optional user name for greeting
};
```

**What it means:**
- `onPromptClick`: Function that receives the selected prompt text
- `userName`: Optional - defaults to "there" if not provided

---

## 4. COMPONENT LOGIC

### **A. State Management** (Line 95)

```typescript
const [selectedAction, setSelectedAction] = useState<string | null>(null);
```

**What it does:** 
- Tracks which quick action is currently selected
- `null` = no modal open
- `"summarize"` = summarize modal is open
- `"create"` = create modal is open, etc.

---

### **B. Event Handlers**

#### **handleQuickActionClick** (Lines 97-99)
```typescript
const handleQuickActionClick = (actionId: string) => {
  setSelectedAction(actionId);  // Opens modal for this action
};
```
**When:** User clicks a quick action button (Summarize, Create, etc.)
**Effect:** Sets state to show that action's modal

---

#### **handleModalClose** (Lines 101-103)
```typescript
const handleModalClose = () => {
  setSelectedAction(null);  // Closes modal
};
```
**When:** User clicks X button in modal or selects an option
**Effect:** Sets state back to null, hiding the modal

---

### **C. Derived Data** (Lines 105-107)

```typescript
const currentModalData = selectedAction
  ? quickActionOptions[selectedAction]
  : null;
```

**What it does:** 
- Gets the modal data for current selected action
- If `selectedAction` is "summarize", returns the summarize options
- If `selectedAction` is null, returns null

**Example:**
```
selectedAction = "summarize"
currentModalData = {
  label: "Summarize",
  icon: "📋",
  options: [...]
}
```

---

## 5. JSX RENDERING

### **A. Header Section** (Lines 111-121)

```typescript
<div className="mb-8">
  <div className="flex items-center gap-2 mb-2">
    <img alt="Sparkle" className="h-6 w-6" src={sparkleIcon} />
  </div>
  <h2 className="text-2xl font-medium text-gray-900">
    Need a hand, {userName}?
  </h2>
</div>
```

**Displays:**
```
✨ (sparkle icon)
"Need a hand, there?"  (or actual userName if provided)
```

---

### **B. Suggested Actions Section** (Lines 123-148)

```typescript
<div className="mb-6 p-4 border border-gray-200 rounded-xl">
  <div className="flex items-center gap-2 mb-4">
    <LuLightbulb size={18} className="text-gray-600" />
    <p className="text-sm font-medium text-gray-700">Suggested</p>
  </div>

  <div className="">
    {suggestedActions.map((action) => {
      const Icon = action.icon;
      return (
        <button
          key={action.id}
          onClick={() => onPromptClick(action.text)}  // Direct send, no modal
          className="w-full flex items-center gap-3 p-3 rounded-lg
            hover:bg-white hover:border hover:border-orange-200
            transition text-left text-sm text-gray-700"
        >
          <Icon size={16} className="text-orange-500 shrink-0" />
          <span>{action.text}</span>
        </button>
      );
    })}
  </div>
</div>
```

**What it renders:**
```
💡 Suggested
━━━━━━━━━━━━━━━━━━━━
➜ Work my 1 new lead
➜ Manage my 3 contacts
➜ Verify my prospect before outreach
```

**Key point:** These buttons send directly to chat (no modal)

---

### **C. Quick Action Buttons** (Lines 150-169)

```typescript
<div className="grid grid-cols-4 gap-2 mb-6">
  {quickActionsConfig.map((action) => {
    const Icon = action.icon;
    return (
      <button
        key={action.id}
        onClick={() => handleQuickActionClick(action.id)}  // Opens modal
        className="flex flex-col items-center justify-center p-3 gap-2
        border border-gray-200 rounded-lg hover:border-orange-300
        hover:bg-orange-50 transition"
      >
        <span className="text-xl"><Icon size={24} color="red" /></span>
        <span className="text-xs font-medium text-gray-700 text-center">
          {action.label}
        </span>
      </button>
    );
  })}
</div>
```

**What it renders:**
```
┌──────┬──────┬──────┬──────┐
│ 📋   │ ➕   │ ❓   │ 📅   │
│Summa-│Create│How do│Meet- │
│ rize │      │ I    │ ings │
└──────┴──────┴──────┴──────┘
```

**Key point:** These buttons open a modal (via `handleQuickActionClick`)

---

### **D. Modal Rendering** (Lines 171-182)

```typescript
{currentModalData && (
  <QuickActionModal
    isOpen={selectedAction !== null}
    title={currentModalData.label}           // e.g., "Summarize"
    icon={currentModalData.icon}             // e.g., "📋"
    options={currentModalData.options}       // Array of 3 options
    onOptionClick={onPromptClick}            // Send selected option
    onClose={handleModalClose}               // Close modal
  />
)}
```

**Conditional rendering:**
- Only renders if `currentModalData` exists
- Passes all modal data as props
- Modal handles its own UI and interactions

---

## 6. COMPLETE DATA FLOW

### **Scenario: User clicks "Summarize"**

```
┌─────────────────────────────────────────────────────┐
│ User clicks "Summarize" button                       │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ onClick → handleQuickActionClick("summarize")        │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ setSelectedAction("summarize")                       │
│ selectedAction state changes                         │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ Component re-renders                                 │
│ currentModalData = quickActionOptions["summarize"]   │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ Modal renders with:                                  │
│ - title: "Summarize"                                 │
│ - options: 3 summarize options                       │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ User clicks option: "Catch me up on my 3 contacts"   │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ Modal calls:                                         │
│ onOptionClick("Catch me up on my 3 contacts")        │
│ onClose() → sets selectedAction = null               │
└──────────────────────┬────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│ onPromptClick (parent) receives: "Catch me up..."    │
│ Sends message to Breeze AI                           │
└─────────────────────────────────────────────────────┘
```

---

## 7. KEY CONCEPTS

### **Two Types of Prompts:**

1. **Direct Prompts** (Suggested Actions)
   - Click → Immediately sends to chat
   - No modal shown
   - Example: "Work my 1 new lead"

2. **Modal Prompts** (Quick Actions)
   - Click → Opens modal with sub-options
   - Choose option → Sends to chat
   - Example: "Summarize" → Choose which summary type

### **State-Based Rendering:**

Component appearance depends on `selectedAction` state:
- `selectedAction = null` → Show suggested actions & buttons
- `selectedAction = "summarize"` → Show modal with summarize options
- `selectedAction = "create"` → Show modal with create options

### **Type Safety:**

```typescript
quickActionOptions: Record<string, {...}>
```

This ensures:
- All quickActionOptions keys must have label, icon, options
- Type checking prevents missing data
- IDE autocomplete works properly

---

## 8. HOW TO ADD NEW QUICK ACTION

If you want to add "Insights" quick action:

**Step 1:** Add to `quickActionOptions`
```typescript
insights: {
  label: "Insights",
  icon: "💡",
  options: [
    { id: "ins-1", text: "What's my pipeline value?" },
    { id: "ins-2", text: "Show me my top deals" },
  ],
}
```

**Step 2:** Add to `quickActionsConfig`
```typescript
{ id: "insights", label: "Insights", icon: LuLightbulb }
```

Done! It will automatically appear in the UI.

---

## Summary

| Part | Purpose |
|------|---------|
| **suggestedActions** | Direct quick prompts (no modal) |
| **quickActionOptions** | Modal content for each quick action |
| **quickActionsConfig** | Button configuration |
| **selectedAction state** | Tracks which modal is open |
| **Handlers** | Manage modal open/close |
| **currentModalData** | Gets modal content for current action |
| **JSX** | Renders UI based on state |
