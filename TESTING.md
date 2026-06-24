# BriefIQ - QA Testing Checklist

## Pre-Testing Setup

- [ ] Backend running: `cd backend && npm run dev` (should listen on port 5001)
- [ ] Frontend running: `cd frontend && npm run dev` (should be on localhost:5173)
- [ ] Browser DevTools open (check Console for errors)
- [ ] Network tab open (verify API calls)

---

## 1. Authentication Flow

### Register
- [ ] Navigate to `http://localhost:5173`
- [ ] Click "Create one" link
- [ ] Form validation:
  - [ ] Empty name shows no error (not required in UI)
  - [ ] Empty email shows focus state
  - [ ] Empty password shows focus state
  - [ ] Password < 6 chars: cannot submit button
  - [ ] Valid form: button enabled
- [ ] Submit with valid data:
  - [ ] User created successfully
  - [ ] Auto-redirects to dashboard
  - [ ] Token stored in localStorage
- [ ] Check Console: No errors, warnings should be minimal

### Login
- [ ] Navigate to login page
- [ ] Valid credentials:
  - [ ] Login succeeds
  - [ ] Auto-redirects to dashboard
  - [ ] localStorage has token and userId
  - [ ] Sidebar shows user name from localStorage

### Logout
- [ ] Click logout in sidebar
- [ ] User redirected to login
- [ ] localStorage cleared

---

## 2. Dashboard (Empty State)

### Visual & Navigation
- [ ] Sidebar visible on left with BriefIQ logo
- [ ] Header with "Meetings" title and "Get started" subtitle
- [ ] No "+ New Meeting" button in header (only when meetings exist)
- [ ] Empty state card shows:
  - [ ] "Ready to transform your meetings?"
  - [ ] 3-step workflow diagram (Upload, Generate, Save)
  - [ ] Single "Create Your First Meeting" CTA button

### KPI Cards (All zeros)
- [ ] 4 cards visible with icons:
  - [ ] Meetings (blue icon) = 0
  - [ ] Action Items (green icon) = 0
  - [ ] Decisions (red icon) = 0
  - [ ] Emails (orange icon) = 0

---

## 3. Create Meeting Workflow

### Step 1: Upload Transcript

#### Visual Design
- [ ] Step indicator shows:
  - [ ] "1" in blue circle (active)
  - [ ] "2" in gray circle
  - [ ] Connected line between
- [ ] AI-Powered Analysis badge visible
- [ ] "Transform Your Meeting Into Insights" heading
- [ ] Split layout: left 2/3 (input) + right 1/3 (preview)

#### Left Side - Transcript Input
- [ ] Title input shows placeholder
- [ ] Transcript textarea (large, ~400px height)
- [ ] "Load Sample" button in transcript label
- [ ] "Generate Insights" button (blue, with Sparkles icon)

#### Right Side - Preview Card
- [ ] Empty state: "No Transcript Yet" with emoji
- [ ] "Load Sample" link works:
  - [ ] Fills in "Q3 Planning Session" title
  - [ ] Fills in sample transcript
  - [ ] Shows success toast
  - [ ] Preview updates with stats

#### Preview Stats (With Transcript)
- [ ] Word count updates as user types
- [ ] Speaker count detects "Name:" patterns
- [ ] Duration estimate appears (~minutes)

#### Generate Insights
- [ ] Button disabled when title or transcript empty
- [ ] Click "Generate Insights":
  - [ ] Shows animated loader (pulsing dots)
  - [ ] Button text: "Analyzing with AI..."
  - [ ] Step indicator: 1→2 transition
  - [ ] Moves to Step 2 results page

---

## 4. Create Meeting - Step 2: Review Insights

### Visual Design
- [ ] Step indicator: both circles filled, "2" in blue
- [ ] Heading shows meeting title (e.g., "Q3 Planning Session")
- [ ] "Review and edit before saving" subtitle

### Tab Interface
- [ ] 4 tabs visible: Summary, Actions, Decisions, Email
- [ ] Tabs have icons (FileText, CheckCircle2, MessageSquare, Mail)
- [ ] Active tab highlighted in blue
- [ ] Inactive tabs gray

### Each Tab Content
- [ ] Summary tab:
  - [ ] Shows AI-generated summary
  - [ ] Editable textarea
  - [ ] Copy button (top right)
- [ ] Actions tab:
  - [ ] Shows action items (newline-separated)
  - [ ] Editable textarea
  - [ ] Copy button works
- [ ] Decisions tab:
  - [ ] Shows decisions list
  - [ ] Editable textarea
  - [ ] Copy button works
- [ ] Email tab:
  - [ ] Shows full follow-up email
  - [ ] Editable textarea
  - [ ] Copy button works

### Copy Button Behavior
- [ ] Click copy button on any tab:
  - [ ] Toast appears: "Copied to clipboard"
  - [ ] Text actually copied (test by pasting)

### Action Buttons
- [ ] "Edit Transcript" button:
  - [ ] Goes back to Step 1
  - [ ] Data preserved (title, transcript, stats)
  - [ ] Can re-generate or modify
- [ ] "Export Email" button:
  - [ ] Downloads .txt file
  - [ ] Filename: `BriefIQ_Recap_Q3_Planning_Session.txt`
  - [ ] File contains email content
- [ ] "Save Meeting" button:
  - [ ] Shows spinner while saving
  - [ ] Success toast: "Meeting saved successfully"
  - [ ] Auto-redirects to dashboard after ~500ms

---

## 5. Dashboard (With Meetings)

### KPI Cards Updated
- [ ] Meetings = 1
- [ ] Action Items = count from parsed text
- [ ] Decisions = count from parsed text
- [ ] Emails = 1
- [ ] Cards have light-colored backgrounds and icons

### Header
- [ ] "+ New Meeting" button now visible
- [ ] Clicking it goes to Step 1 of create workflow

### Recent Meetings Table
- [ ] Shows meeting row with:
  - [ ] Title: "Q3 Planning Session"
  - [ ] Date: Today's date in readable format
  - [ ] "View" button (blue)
  - [ ] "Delete" button (red/pink)
- [ ] Hover row:
  - [ ] Background color changes to light gray
  - [ ] Buttons more prominent
- [ ] Clicking "View":
  - [ ] Navigates to Meeting Details page

---

## 6. Meeting Details Page

### Visual Design
- [ ] Back button with arrow
- [ ] Heading: Meeting title
- [ ] Date in gray text below title
- [ ] Grid layout with cards

### Detail Cards
- [ ] Summary card:
  - [ ] Icon (FileText) + "Summary" title
  - [ ] Copy button
  - [ ] Content preview
- [ ] Action Items card:
  - [ ] Icon (CheckCircle2) + "Action Items" title
  - [ ] Copy button
  - [ ] Bulleted list of items
- [ ] Decisions card:
  - [ ] Icon (MessageSquare) + "Decisions" title
  - [ ] Copy button
  - [ ] Bulleted list of decisions
- [ ] Follow-up Email card:
  - [ ] Icon (Mail) + "Follow-up Email" title
  - [ ] Copy button
  - [ ] Email content preview (monospace font)
- [ ] Full Transcript card (below, full-width):
  - [ ] "Meeting Transcript" title
  - [ ] Monospace font, scrollable box
  - [ ] Original transcript text

### Copy Buttons
- [ ] Each card has copy button (top right)
- [ ] Click: shows success toast

### Export Email Button
- [ ] Clicking:
  - [ ] Downloads email file
  - [ ] Same filename as before

### Delete Meeting Button
- [ ] Red button at bottom
- [ ] Clicking shows confirmation dialog:
  - [ ] "Delete Meeting?" heading
  - [ ] Confirmation text
  - [ ] "Cancel" button (gray)
  - [ ] "Delete" button (red)
- [ ] Cancel closes dialog, stays on page
- [ ] Delete confirms:
  - [ ] Success toast
  - [ ] Auto-redirect to dashboard
  - [ ] Meeting removed from list
  - [ ] KPI cards update (counts decrease)

---

## 7. Multiple Meetings

### Create Second Meeting
- [ ] Create new meeting with different data
- [ ] Both meetings appear in dashboard table
- [ ] KPI cards increase:
  - [ ] Meetings: 1 → 2
  - [ ] Actions: X → Y (based on content)
  - [ ] Decisions: X → Y (based on content)

### Navigation Between Meetings
- [ ] Click "View" on first meeting → details page
- [ ] Click back → dashboard
- [ ] Table shows both meetings
- [ ] Click "View" on second meeting → correct details shown
- [ ] Delete one meeting:
  - [ ] Confirm delete
  - [ ] Dashboard shows 1 meeting
  - [ ] KPI cards update
  - [ ] Can still access remaining meeting

---

## 8. Error Handling

### Network Errors
- [ ] Disconnect backend, try to generate insights:
  - [ ] Shows: "Failed to generate summary. Please try again."
  - [ ] No toast notification (only error message)
- [ ] Restart backend, should work again

### Unauthorized (401)
- [ ] Manually clear localStorage token
- [ ] Try to access `/dashboard`:
  - [ ] Should redirect to login
- [ ] Try to generate summary with invalid token:
  - [ ] Gets 401 error
  - [ ] Redirects to login

### Validation Errors
- [ ] Try to save without title:
  - [ ] Shows error message before API call
- [ ] Try to save without transcript:
  - [ ] Shows error message before API call

---

## 9. UI/UX Polish

### Loading States
- [ ] Generate button shows spinner (pulsing dots):
  - [ ] "Analyzing with AI..."
  - [ ] Not disabled during loading
- [ ] Save button shows spinner:
  - [ ] "Saving..."
  - [ ] Disabled during loading

### Toasts
- [ ] "Sample transcript loaded" (success, green)
- [ ] "Summary generated successfully" (success, green)
- [ ] "Meeting saved successfully" (success, green)
- [ ] "Email exported" (success, green)
- [ ] "Copied to clipboard" (success, green)
- [ ] All toasts appear bottom-right
- [ ] Auto-dismiss after ~3 seconds
- [ ] Smooth slide-in animation

### Empty States
- [ ] Dashboard with no meetings: clear workflow diagram
- [ ] Preview with no transcript: helpful guidance
- [ ] All states have clear CTAs

### Hover States
- [ ] Buttons change color/shadow on hover
- [ ] Table rows highlight on hover
- [ ] Cards have subtle shadow on hover

### Responsive
- [ ] At 1200px: Layout still works
- [ ] At 768px (tablet):
  - [ ] Sidebar might collapse (if implemented)
  - [ ] Split layout becomes single column
- [ ] At 375px (mobile):
  - [ ] All elements readable
  - [ ] No horizontal overflow
  - [ ] Buttons still clickable

---

## 10. Browser Console & Performance

### No Errors
- [ ] Console: No red error messages
- [ ] Console: Minimal warnings
- [ ] Network tab: All API calls 200/201 status
- [ ] No failed requests

### Performance
- [ ] Pages load quickly (<2s)
- [ ] Transitions smooth
- [ ] No jank or flickering
- [ ] Scrolling smooth

---

## 11. Data Persistence

### Refresh Page
- [ ] On dashboard: Still shows meetings (from localStorage token)
- [ ] On details page: Refresh still shows meeting (navigates from URL or needs to refetch)
- [ ] On create page: Step 2, refresh still shows results

### Cross-Tab
- [ ] Open two tabs of dashboard
- [ ] Create meeting in tab 1
- [ ] Refresh tab 2:
  - [ ] New meeting appears (if refetch implemented)

---

## Final Checklist

- [ ] No console errors on any page
- [ ] All buttons work as expected
- [ ] All text is readable and properly aligned
- [ ] Colors match design (navy, white, blue, gray, no purple)
- [ ] Icons display correctly
- [ ] Database has meetings with proper timestamps
- [ ] Token doesn't leak in localStorage key names
- [ ] .env files not committed (check .gitignore)
- [ ] No API keys visible in code
- [ ] Sample transcript displays properly
- [ ] AI generation completes successfully
- [ ] Save, delete, and view operations work end-to-end

---

## Known Limitations (Document if Applicable)

- [ ] Mobile responsive (if not fully implemented)
- [ ] Real OpenAI integration (falls back to mock if no API key)
- [ ] Multiple user isolation (each user sees only their meetings)

---

## Sign-Off

- **Tested By**: _______________
- **Date**: _______________
- **Result**: [ ] Pass [ ] Fail
- **Notes**: _____________________________________________________
