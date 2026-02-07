# Browser Testing Guide

Open `index.html` in your browser (File → Open, or drag the file into the browser).

## Test Data

| Field | Valid | Invalid (for error testing) |
|-------|-------|-----------------------------|
| Name | `Jane Doe` | `A` (too short), empty |
| Email | `jane@example.com` | `invalid`, `test@` | 
| Message | `This is my feedback message.` | `short` (too short), empty |

## Test Cases

### 1. Form validation – error messages
- [ ] Submit empty form → "Name is required", "Email is required", "Message is required"
- [ ] Name: `A` → "Name must be at least 2 characters"
- [ ] Email: `invalid` → "Please enter a valid email address"
- [ ] Message: `short` → "Message must be at least 10 characters"
- [ ] Invalid fields get red border (`.error` class)

### 2. Form submission – success path
- [ ] Name: `Jane Doe`, Email: `jane@example.com`, Message: `This is my feedback message.` → Success message appears
- [ ] Form resets after successful submit

### 3. Counter workflow
- [ ] Click "Increment" → counter increases
- [ ] Multiple clicks → counter updates correctly

### 4. Reset button
- [ ] Fill form, trigger errors, click Reset → errors clear, form clears

### 5. Responsive design
- [ ] Resize to < 600px → form buttons stack vertically, smaller header
- [ ] Resize to < 400px → reduced padding, smaller title

### 6. Console monitoring
- [ ] Open DevTools (F12) → Console
- [ ] No errors on load
- [ ] No errors during form submit/counter click
- [ ] Global handlers capture any uncaught errors
