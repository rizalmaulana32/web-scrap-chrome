# Installation Guide

## Quick Start (3 Steps)

### 1. Navigate to Chrome Extensions

Open Chrome and go to:
```
chrome://extensions/
```

Or: Menu (⋮) → Extensions → Manage Extensions

### 2. Enable Developer Mode

Toggle the **"Developer mode"** switch in the top-right corner

### 3. Load the Extension

1. Click **"Load unpacked"** button
2. Navigate to and select the `web-scrap-chrome` folder
3. Click "Select Folder"

✅ Done! The extension icon should now appear in your toolbar.

---

## Testing the Extension

### Test 1: Basic Extraction

1. Navigate to any website (e.g., https://news.ycombinator.com)
2. Right-click on any element (headline, article, div)
3. Click **"Extract Data"** from the context menu
4. Click the extension icon in the toolbar
5. View the extracted data in the popup

### Test 2: CSV Download

1. After extracting data (see Test 1)
2. In the popup, click the green **"Download CSV"** button
3. Check your Downloads folder for the CSV file

### Test 3: History

1. Extract data from multiple elements on different pages
2. Open the extension popup
3. Scroll down to see your extraction history
4. Click any history item to view that extraction

### Test 4: Clear History

1. In the popup, click **"Clear History"** button
2. Confirm the dialog
3. Verify history is cleared

---

## Troubleshooting

### Extension doesn't load
- ✓ Check all files exist in the folder
- ✓ Verify icon files exist in `icons/` directory
- ✓ Check Chrome developer console for errors

### Context menu doesn't appear
- ✓ Refresh the webpage (Ctrl+R / Cmd+R)
- ✓ Reload the extension in chrome://extensions/
- ✓ Check the extension is enabled

### Data not extracting
- ✓ Make sure you right-clicked BEFORE opening the context menu
- ✓ Open the background service worker console for errors
- ✓ Check the webpage's console (F12) for content script errors

### Icons showing as broken
- ✓ Run `python3 create_icons.py` to regenerate icons
- ✓ Verify icon files exist in `icons/` directory
- ✓ Check file permissions

---

## File Checklist

Make sure these files exist:

```
web-scrap-chrome/
├── ✓ manifest.json
├── ✓ background.js
├── ✓ content.js
├── ✓ popup.html
├── ✓ popup.js
├── ✓ README.md
├── ✓ create_icons.py (optional)
└── icons/
    ├── ✓ icon16.png
    ├── ✓ icon48.png
    └── ✓ icon128.png
```

---

## Updating the Extension

After making code changes:

1. Go to `chrome://extensions/`
2. Click the **refresh icon** (🔄) on the extension card
3. For content script changes: **reload the webpage** as well

---

## Debugging

### Background Script Console
1. Go to `chrome://extensions/`
2. Find "Web Scraper Assistant"
3. Click **"service worker"** link
4. Console will open showing background script logs

### Content Script Console
1. Open any webpage
2. Press **F12** to open DevTools
3. Go to **Console** tab
4. You should see: "Web Scraper Assistant content script loaded"

### Popup Console
1. Open the extension popup
2. Right-click anywhere in the popup
3. Select **"Inspect"**
4. Console will show popup script logs

---

## Next Steps

- Read `README.md` for full documentation
- Try extracting different types of elements
- Test CSV export functionality
- Explore the extraction history feature

**Happy scraping!** 🚀
