# Web Scraper Assistant - User Guide

## 📖 Complete Guide to Using the Extension

---

## Table of Contents
1. [Installation](#installation)
2. [First-Time Setup](#first-time-setup)
3. [Basic Usage](#basic-usage)
4. [Advanced Features](#advanced-features)
5. [Real-World Examples](#real-world-examples)
6. [Troubleshooting](#troubleshooting)
7. [Tips & Tricks](#tips--tricks)

---

## Installation

### Step-by-Step Installation

1. **Download the Extension**
   - Download or clone this repository
   - Make sure you have the `web-scrap-chrome` folder

2. **Open Chrome Extensions**
   - Open Google Chrome
   - Type in address bar: `chrome://extensions/`
   - Press Enter

3. **Enable Developer Mode**
   - Look at the top-right corner
   - Toggle **"Developer mode"** to ON (should turn blue)

4. **Load the Extension**
   - Click **"Load unpacked"** button (top-left)
   - Browse to the `web-scrap-chrome` folder
   - Click **"Select Folder"**

5. **Verify Installation**
   - You should see "Web Scraper Assistant" card appear
   - Extension icon (blue square) appears in toolbar
   - No red errors shown

✅ **Installation Complete!**

---

## First-Time Setup

### Important: Refresh Your Pages!

After installing the extension, you MUST refresh any open webpages:

1. **Close all open tabs** (or press F5 on each one)
2. **Open a new tab**
3. **Navigate to a test site**: https://example.com
4. **Press F5** to refresh

### Verify It's Working

1. Press **F12** to open Developer Tools
2. Click **Console** tab
3. Look for this message:
   ```
   Web Scraper Assistant content script loaded
   ```

**✅ If you see this message:** Extension is ready!
**❌ If you DON'T see it:** Refresh the page again (F5)

---

## Basic Usage

### The 5-Step Workflow

```
1. OPEN PAGE → 2. REFRESH → 3. RIGHT-CLICK → 4. EXTRACT → 5. VIEW DATA
```

### Step 1: Open a Webpage
Navigate to any normal website:
- ✅ https://example.com
- ✅ https://news.ycombinator.com
- ✅ https://github.com
- ❌ chrome://extensions/ (won't work)

### Step 2: Refresh the Page
Press **F5** after loading the extension

### Step 3: Right-Click an Element
Right-click on ANY element:
- Text (headlines, paragraphs)
- Images
- Links
- Containers (divs, articles, sections)

### Step 4: Click "Extract Data"
Select **"Extract Data"** from the context menu

You'll see a notification:
```
✅ Data extracted successfully!
Click the extension icon to view.
```

### Step 5: View Extracted Data
Click the extension icon (blue square in toolbar)

The popup shows:
- 📅 **Timestamp** - When you extracted it
- 📄 **Page Info** - Title and URL
- 🏷️ **Element Type** - What you clicked (div, article, etc.)
- 📝 **Text Content** - All text inside the element
- 🖼️ **Images** - Image URLs with alt text
- 🔗 **Links** - All hyperlinks with anchor text

---

## Advanced Features

### 1. Extraction History

**Access History:**
- Open popup
- Scroll to "Extraction History" section
- See last 50 extractions

**History Shows:**
- Page title
- Timestamp
- Text preview
- Quick indicators: 📝 (text) 🖼️ (images) 🔗 (links)

**Click Any Item:**
- Click a history item to view full extraction
- No need to re-extract data

**Clear History:**
- Click red "Clear History" button
- Confirm in dialog
- History clears immediately

### 2. CSV Download

**What Gets Downloaded:**
- Page metadata (title, URL, timestamp)
- Element information
- Full text content
- All image URLs and alt text
- All link URLs and anchor text

**How to Download:**
1. Extract data (right-click → Extract Data)
2. Open popup
3. Click green **"Download CSV"** button
4. Choose save location
5. File saved as: `web-scraper-data-YYYY-MM-DD-HH-MM-SS.csv`

**Open CSV in:**
- Microsoft Excel
- Google Sheets
- LibreOffice Calc
- Any text editor

### 3. Extract from Parent Elements

**Pro Tip:** Right-click on PARENT containers to extract multiple items at once!

**Example:**
```html
<article>  ← Right-click HERE
  <h1>Article Title</h1>
  <img src="photo.jpg">
  <p>Article text...</p>
  <a href="/link">Read more</a>
</article>
```

**Result:** Extracts ALL content:
- Title text
- Image URL
- Paragraph text
- Link URL

---

## Real-World Examples

### Example 1: Research News Articles

**Scenario:** You're researching a topic and want to save article titles and links.

**Steps:**
1. Go to https://news.ycombinator.com
2. Right-click on the entire story list container
3. Click "Extract Data"
4. Download as CSV
5. Open in Excel to analyze all stories

**What You Get:**
- All story titles
- All story links
- Timestamps
- Organized data for analysis

---

### Example 2: Save Product Information

**Scenario:** Shopping comparison - save product details from multiple sites.

**Steps:**
1. Go to Amazon/eBay/etc.
2. Right-click on a product card
3. Click "Extract Data"
4. Repeat for 5-10 products
5. View history to compare
6. Download all as CSV

**What You Get:**
- Product names
- Prices (in text)
- Image URLs
- Product page links
- Easy comparison in spreadsheet

---

### Example 3: Document Website Structure

**Scenario:** You're documenting a website's navigation structure.

**Steps:**
1. Go to the target website
2. Right-click on the main navigation bar
3. Click "Extract Data"
4. Right-click on footer
5. Click "Extract Data"
6. Download CSV with all links

**What You Get:**
- Complete navigation map
- All internal/external links
- Link hierarchy
- Easy documentation for your team

---

### Example 4: Image Collection

**Scenario:** Collecting reference images for a project.

**Steps:**
1. Go to an image gallery site
2. Right-click on the gallery container
3. Click "Extract Data"
4. Download CSV
5. CSV contains all image URLs

**What You Get:**
- All image URLs in one file
- Alt text descriptions
- Easy to batch download later
- Organized reference list

---

### Example 5: Extract Code Examples

**Scenario:** Saving code snippets from documentation sites.

**Steps:**
1. Go to documentation site (e.g., MDN, Stack Overflow)
2. Right-click on code block or answer
3. Click "Extract Data"
4. View in popup (properly formatted)
5. Save to history for later reference

**What You Get:**
- Code snippets saved
- Context preserved
- Easy to reference later
- No need to bookmark multiple pages

---

## Troubleshooting

### Issue: "Could not establish connection"

**Why:** Content script not loaded on the page.

**Fix:**
1. Press **F5** to refresh the page
2. Wait for page to fully load
3. Check console (F12) for: `Web Scraper Assistant content script loaded`
4. Try extracting again

---

### Issue: Context menu doesn't show "Extract Data"

**Why:** Background service worker not running.

**Fix:**
1. Go to `chrome://extensions/`
2. Find "Web Scraper Assistant"
3. Click "service worker" link
4. Check for red errors
5. If errors exist, click reload button
6. Refresh your webpage

---

### Issue: No notification after clicking "Extract Data"

**Why:** Possible error in extraction process.

**Fix:**
1. Go to `chrome://extensions/`
2. Click "service worker" link
3. Click "Extract Data" again
4. Watch for error messages in service worker console
5. Also check webpage console (F12)

---

### Issue: Popup shows "No extraction history"

**Why:** You haven't extracted data yet, or history was cleared.

**Fix:**
1. Go to any webpage
2. Right-click an element
3. Click "Extract Data"
4. Wait for success notification
5. Click extension icon
6. Data should now appear

---

### Issue: CSV download doesn't work

**Why:** Browser's download settings or permissions issue.

**Fix:**
1. Check Chrome download settings
2. Allow automatic downloads for this extension
3. Try extracting data again
4. Click "Download CSV" again
5. Choose save location when prompted

---

## Tips & Tricks

### Tip 1: Extract Smart Containers

Instead of clicking individual elements, right-click on:
- `<article>` tags (blog posts)
- `<main>` tags (main content)
- `<nav>` tags (navigation bars)
- `<section>` tags (page sections)

This extracts ALL nested content at once!

---

### Tip 2: Use History for Comparison

Extract data from multiple similar elements:
1. Extract from Element A
2. Extract from Element B
3. Extract from Element C
4. Open history
5. Click through each to compare

Great for A/B testing or comparison shopping!

---

### Tip 3: Quick Text Backup

Need to save text before a page refresh?
1. Right-click the text area
2. Click "Extract Data"
3. Text is now safely stored in history
4. Even if page refreshes, your data is saved!

---

### Tip 4: Bulk Link Collection

Collecting many links from a page?
1. Right-click the parent container
2. Click "Extract Data"
3. Download CSV
4. Open CSV - all links in column B!

---

### Tip 5: Use Console for Debugging

Always keep console open (F12) when testing:
- See when content script loads
- Watch for extraction messages
- Catch errors early
- Verify everything works

---

### Tip 6: Test Different Element Types

Experiment with different elements:
- Headers (`<h1>`, `<h2>`)
- Paragraphs (`<p>`)
- Lists (`<ul>`, `<ol>`)
- Tables (`<table>`)
- Divs (`<div>`)
- Articles (`<article>`)

Each gives different results!

---

### Tip 7: Check Permissions

If extraction fails on certain sites:
1. Go to `chrome://extensions/`
2. Click "Details" on the extension
3. Scroll to "Site access"
4. Make sure it says "On all sites"

---

### Tip 8: Organize with Timestamps

All extractions have timestamps:
- Morning research: 9am extractions
- Afternoon comparison: 2pm extractions
- Easy to track when you found what

---

### Tip 9: CSV Power Users

Open CSV files in Google Sheets for:
- Sorting by timestamp
- Filtering by page URL
- Searching across all extractions
- Creating pivot tables

---

### Tip 10: Refresh is King

**Remember:** When in doubt, refresh!
- Extension just installed? → Refresh
- Extension just updated? → Refresh
- Something not working? → Refresh

Press F5 and try again!

---

## Best Practices

### ✅ DO:

1. **Always refresh pages** after loading the extension
2. **Check console** to verify content script loaded
3. **Extract from parent elements** for bulk data
4. **Use history** to compare multiple extractions
5. **Download CSV** for long-term storage
6. **Test on simple pages** first (example.com)
7. **Keep extension updated**

### ❌ DON'T:

1. **Don't test on chrome:// pages** - won't work
2. **Don't forget to refresh** after installing
3. **Don't extract sensitive data** (passwords, personal info)
4. **Don't extract from local files** without enabling permission
5. **Don't expect instant extraction** - wait for notification
6. **Don't ignore console errors** - they tell you what's wrong

---

## Summary

**Remember the workflow:**
```
INSTALL → REFRESH → RIGHT-CLICK → EXTRACT → VIEW → DOWNLOAD
```

**Key Points:**
- ✅ Always refresh pages after loading extension
- ✅ Check console for "content script loaded" message
- ✅ Wait for "Data extracted successfully" notification
- ✅ Use history to review past extractions
- ✅ Download CSV for permanent storage

**Need Help?**
- See **QUICK_FIX.md** for common issues
- See **DEBUGGING.md** for detailed troubleshooting
- See **FIXES_APPLIED.md** for recent bug fixes

---

**Happy Scraping! 🚀**
