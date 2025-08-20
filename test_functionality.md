# Jira Clone MVP - Comprehensive Test Plan

## 🧪 **Test Cases for All Functionality**

### **Prerequisites**
- Application is running: Backend (localhost:8000) and Frontend (localhost:3000)
- Test user is logged in (admin/admin123)
- Sample project exists

---

## **1. Issue Creation Tests** ✅

### Test Case 1.1: Create Basic Issue
**Steps:**
1. Navigate to project board
2. Click "Create Issue" button
3. Fill in title: "Test Issue Creation"
4. Select type: Task (📋)
5. Select priority: Medium (🟡)
6. Leave assignee as "Unassigned"
7. Click "Create Issue"

**Expected Result:**
- Issue appears in "To Do" column
- Issue has correct title and type icon
- Issue shows as unassigned

### Test Case 1.2: Create Issue with Assignee
**Steps:**
1. Navigate to project board
2. Click "Create Issue" button
3. Fill in title: "Test Issue with Assignee"
4. Select assignee from dropdown
5. Click "Create Issue"

**Expected Result:**
- Issue appears with assigned user avatar
- Assignee name visible on issue card

### Test Case 1.3: Create Bug Issue
**Steps:**
1. Create new issue
2. Select type: Bug (🐛)
3. Select priority: High (🔴)
4. Add description: "This is a test bug description with multiple lines and details."

**Expected Result:**
- Issue shows bug icon (red)
- Priority indicator shows high
- Description preserved

---

## **2. Issue Editing Tests** ✅

### Test Case 2.1: Access Edit Page
**Steps:**
1. Navigate to any issue detail page
2. Click "Edit" button

**Expected Result:**
- Edit page loads with current issue data
- All fields pre-populated correctly
- Form shows current values

### Test Case 2.2: Edit Issue Title and Description
**Steps:**
1. Go to issue edit page
2. Change title to "Updated Issue Title"
3. Update description
4. Click "Save Changes"

**Expected Result:**
- Issue title updated on detail page
- Description reflects changes
- Redirects to issue detail page

### Test Case 2.3: Change Issue Status
**Steps:**
1. Edit an issue
2. Change status from "To Do" to "In Progress"
3. Save changes
4. Return to board

**Expected Result:**
- Issue moved to "In Progress" column
- Status updated everywhere

### Test Case 2.4: Change Assignee
**Steps:**
1. Edit an unassigned issue
2. Select an assignee from dropdown
3. Save changes

**Expected Result:**
- Issue shows assignee avatar
- Assignee name visible on issue card
- Detail page shows correct assignee

---

## **3. Drag and Drop Tests** ✅

### Test Case 3.1: Move Issue Between Columns
**Steps:**
1. Navigate to project board
2. Drag an issue from "To Do" to "In Progress"
3. Drop the issue

**Expected Result:**
- Issue appears in new column
- Status updated in backend
- Change persists on page refresh

### Test Case 3.2: Move Issue to Done
**Steps:**
1. Drag an issue to "Done" column
2. Refresh page

**Expected Result:**
- Issue stays in Done column
- Status shows as completed

---

## **4. Invite System Tests** ✅

### Test Case 4.1: Send Project Invite
**Steps:**
1. Go to project board
2. Click "Invite Developer"
3. Search for a user
4. Click "Invite" on a user

**Expected Result:**
- Success message appears
- Invite sent confirmation

### Test Case 4.2: View Sent Invites
**Steps:**
1. Navigate to "Invites" page
2. Click "Sent" tab

**Expected Result:**
- Shows list of sent invites
- Shows status (pending/accepted/declined)
- Shows invite date

### Test Case 4.3: Accept Invite (Multi-User Test)
**Steps:**
1. Login as different user
2. Go to "Invites" page
3. Click "Accept" on pending invite

**Expected Result:**
- Invite status changes to "Accepted"
- User becomes project member
- Can access project board

---

## **5. User Interface Tests** ✅

### Test Case 5.1: Dark Mode Toggle
**Steps:**
1. Click moon icon in navigation
2. Verify all pages switch to dark theme
3. Click sun icon to switch back

**Expected Result:**
- Theme changes consistently across all pages
- Preference persists on page refresh

### Test Case 5.2: Navigation Tests
**Steps:**
1. Test all navigation links
2. Verify breadcrumbs work
3. Test back buttons

**Expected Result:**
- All navigation works correctly
- No broken links
- Proper page transitions

---

## **6. Form Validation Tests** ✅

### Test Case 6.1: Required Field Validation
**Steps:**
1. Try to create issue without title
2. Try to submit empty forms

**Expected Result:**
- Submit button disabled when required fields empty
- Form shows validation messages

### Test Case 6.2: Loading States
**Steps:**
1. Submit forms and observe loading states
2. Test with slow connection

**Expected Result:**
- Loading spinners appear
- Buttons disable during submission
- Clear feedback to user

---

## **7. API Integration Tests** ✅

### Test Case 7.1: Error Handling
**Steps:**
1. Turn off backend
2. Try to perform actions
3. Turn backend back on

**Expected Result:**
- Graceful error messages
- App doesn't crash
- Functionality restores when backend returns

### Test Case 7.2: Data Persistence
**Steps:**
1. Create issues
2. Edit issues
3. Refresh browser
4. Navigate away and back

**Expected Result:**
- All changes persist
- Data remains consistent
- No data loss

---

## **8. Comment System Tests** ✅

### Test Case 8.1: Add Comments
**Steps:**
1. Go to issue detail page
2. Add a comment
3. Submit comment

**Expected Result:**
- Comment appears immediately
- Shows correct user and timestamp
- Comment persists on refresh

---

## **🎯 Quick Verification Checklist**

- [ ] Can create issues with all field types
- [ ] Can edit issues and see changes reflected
- [ ] Can assign and reassign users to issues
- [ ] Drag and drop works between all columns
- [ ] Can send and manage project invites
- [ ] Edit button on issue detail page works
- [ ] Assignee dropdown populates with users
- [ ] All forms handle validation correctly
- [ ] Dark mode works consistently
- [ ] Navigation works without errors
- [ ] Comments can be added to issues
- [ ] All changes persist after page refresh

---

## **🐛 Known Issues to Fix**
*(Update this as issues are found and resolved)*

1. ✅ **FIXED**: Edit button was not functional - now links to edit page
2. ✅ **FIXED**: Assignee dropdown was not populated - now fetches all users
3. ✅ **FIXED**: Issue editing was missing - created dedicated edit page
4. 🔍 **TESTING**: Drag and drop status updates
5. 🔍 **TESTING**: Invite system end-to-end flow

---

## **🚀 Test Execution**

To run this test plan:

1. **Start the application**:
   ```bash
   cd /Users/adityasalabh/Desktop/SideProject/JiraClone
   ./setup.sh
   ```

2. **Access the application**: http://localhost:3000

3. **Login**: admin / admin123

4. **Execute each test case systematically**

5. **Report any failures** and mark checkboxes as tests pass

---

## **✅ Success Criteria**

All test cases should pass with:
- ✅ No browser console errors
- ✅ All functionality working as expected
- ✅ Data persistence across page refreshes
- ✅ Proper error handling
- ✅ Consistent UI/UX experience
- ✅ All buttons and links functional
