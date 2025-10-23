# Debugging Guide - "Extract Data" Not Working

When you right-click "Extract Data" but nothing happens, follow these debugging steps:

## Step 1: Check Background Service Worker

The background script creates the context menu and handles extraction.

### How to Check:

1. Go to `chrome://extensions/`
2. Find "Web Scraper Assistant"
3. Look for **"service worker"** link (it might say "inactive")
4. Click the **"service worker"** link

### What to Look For:

**✅ Good Signs:**
```
Web Scraper Assistant installed successfully
```

**❌ Bad Signs:**
```
Uncaught SyntaxError: ...
ReferenceError: ...
(Any red errors)
```

### Fix:
- If you see errors, the background.js file has issues
- If it says "inactive", click it to activate and check for errors

---

## Step 2: Check Content Script on Webpage

The content script must load on the webpage to capture clicks.

### How to Check:

1. Open any webpage (e.g., https://example.com)
2. Press **F12** to open DevTools
3. Go to **Console** tab
4. Look for this message:
   ```
   Web Scraper Assistant content script loaded
   ```

### What to Look For:

**✅ Good Sign:**
```
Web Scraper Assistant content script loaded
```

**❌ Bad Signs:**
- No message appears
- Red errors about content.js
- "chrome.runtime.sendMessage" errors

### Fix:
- If no message: Content script didn't load, need to refresh page
- If errors: Check the error message

---

## Step 3: Test Right-Click Tracking

### How to Test:

1. Open webpage's console (F12 → Console)
2. Right-click on **any element** (don't select anything yet)
3. Look for:
   ```
   Right-clicked element: <div>...</div>
   ```

### What to Look For:

**✅ Good Sign:**
```
Right-clicked element: HTMLDivElement
```

**❌ Bad Sign:**
- No message when you right-click

### Fix:
- Content script not tracking clicks
- Refresh the page after enabling extension

---

## Step 4: Test Context Menu Click

### How to Test:

1. Right-click any element
2. Click **"Extract Data"**
3. Check **both consoles**:
   - Background service worker console
   - Webpage console (F12)

### In Service Worker Console, Look For:
```
Extracting data from element...
```

### In Webpage Console, Look For:
```
Right-clicked element: ...
Extracting data from element...
```

### What to Look For:

**✅ Good Sign:**
- Messages appear in both consoles
- No errors

**❌ Bad Signs:**
```
Error sending message: Could not establish connection
Error: Extension context invalidated
```

---

## Common Issues & Fixes

### Issue 1: "Service worker inactive"
**Fix:** Click the service worker link to activate it, then refresh your webpage

### Issue 2: "Could not establish connection"
**Fix:**
1. Refresh the webpage (F5)
2. Reload the extension at chrome://extensions/
3. Try again

### Issue 3: Content script not loading
**Fix:**
1. Go to chrome://extensions/
2. Click reload icon on the extension
3. **Refresh the webpage** (F5) - This is critical!
4. Check console for "Web Scraper Assistant content script loaded"

### Issue 4: Context menu doesn't show "Extract Data"
**Fix:**
1. Check background service worker console for errors
2. Reload extension
3. Try right-clicking on a different website

### Issue 5: Nothing in popup
**Fix:**
1. You need to right-click "Extract Data" first
2. Then click the extension icon
3. The popup should show the extracted data

---

## Quick Diagnostic Checklist

Run through this checklist:

- [ ] Extension is enabled at chrome://extensions/
- [ ] Extension icon appears in toolbar
- [ ] Service worker shows no red errors
- [ ] Refreshed the webpage after loading extension
- [ ] Console shows "Web Scraper Assistant content script loaded"
- [ ] Right-clicking shows "Right-clicked element" in console
- [ ] Context menu shows "Extract Data" option
- [ ] Clicking "Extract Data" shows messages in console

---

## Step-by-Step Test Procedure

Follow these exact steps:

1. **Reload Extension:**
   - Go to chrome://extensions/
   - Find Web Scraper Assistant
   - Click reload icon (🔄)

2. **Check Service Worker:**
   - Click "service worker" link
   - Should see: "Web Scraper Assistant installed successfully"
   - Leave this console window open

3. **Open Test Page:**
   - Open new tab
   - Go to: https://example.com
   - Press F12 (DevTools)
   - Go to Console tab

4. **Verify Content Script:**
   - Look for: "Web Scraper Assistant content script loaded"
   - If not there, refresh page (F5)

5. **Test Right-Click:**
   - Right-click the main heading "Example Domain"
   - Look for: "Right-clicked element: ..." in console
   - Context menu should show "Extract Data"

6. **Click Extract Data:**
   - Click "Extract Data" from context menu
   - Check both consoles for messages
   - Look for "Extracting data from element..."

7. **Check Popup:**
   - Click extension icon in toolbar
   - Should see extracted data
   - Should show "Example Domain" text

---

## Still Not Working?

### Collect Debug Information:

1. **Background Service Worker Console:**
   - Copy all messages (especially errors)

2. **Webpage Console:**
   - Copy all messages (especially errors)

3. **Extension Status:**
   - Screenshot of chrome://extensions/ showing your extension

4. **What happens:**
   - Do you see "Extract Data" in context menu? (Yes/No)
   - What happens when you click it?
   - Any error messages?

---

## Manual Verification Script

Run this in the webpage console to test content script:

```javascript
// Test if content script is loaded
if (typeof chrome !== 'undefined' && chrome.runtime) {
  console.log('✅ Chrome runtime available');
  chrome.runtime.sendMessage({action: 'ping'}, response => {
    if (chrome.runtime.lastError) {
      console.log('❌ Error:', chrome.runtime.lastError.message);
    } else {
      console.log('✅ Message sent successfully');
    }
  });
} else {
  console.log('❌ Chrome runtime not available');
}
```

---

## Next Steps

After going through these steps, you should know:
1. Is the service worker running?
2. Is the content script loaded?
3. Where exactly does it fail?

This will help us identify and fix the specific issue!
