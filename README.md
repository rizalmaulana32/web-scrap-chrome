# Web Scraper Assistant

Extract text, images, and links from any webpage with a simple right-click.

Built with Vanilla JavaScript (no frameworks, no build tools).

## Features

- Right-click any element to extract data
- Clean popup UI to view extracted content
- Download data as CSV
- Saves your last 50 extractions
- All data stored locally in your browser

## Installation

1. Download this folder
2. Go to `chrome://extensions/`
3. Turn on "Developer mode" (top-right)
4. Click "Load unpacked"
5. Select this folder

The icons are already created - just load and go.

## How to Use

### First time setup:
After installing, **refresh any open webpages** (press F5). The extension only loads when pages load.

### Basic workflow:

1. **Right-click** any element on a webpage
2. Click **"Extract Data"**
3. Click the **extension icon** to see results

That's it.

### What gets extracted:
- All text content
- Image URLs and alt text
- All links and their text
- Even CSS background images

### Pro tip:
Right-click on parent containers (like `<article>` or `<div>` tags) to extract everything inside at once.

## Features

### History
Open the popup to see your last 50 extractions. Click any item to view it again.

### CSV Export
Click the green "Download CSV" button to save data. Opens in Excel or Google Sheets.

### Clear History
Red "Clear History" button removes everything. No undo, so be careful.

## Common Issues

**"Could not establish connection" error?**
- Refresh the webpage (F5)
- Content scripts load when the page loads, not when you install the extension

**"Extract Data" doesn't appear in menu?**
- Reload the extension at `chrome://extensions/`
- Refresh the webpage
- Make sure you're not on a chrome:// page

**Nothing happens when I click "Extract Data"?**
- Check if you see a notification
- Open F12 console and look for errors
- Make sure the page was refreshed after installing

**Clear History doesn't work?**
- This was a bug, it's fixed now
- Reload the extension and try again

## What works and what doesn't

**Works on:**
- Any normal website (http/https)
- News sites, blogs, GitHub, Wikipedia, etc.

**Doesn't work on:**
- chrome:// pages (extensions, settings)
- Chrome Web Store
- Local files unless you enable it

Chrome security blocks extensions on browser pages.

## Project Structure

```
web-scrap-chrome/
├── manifest.json       # Extension config
├── background.js       # Handles context menu and storage
├── content.js          # Extracts data from pages
├── popup.html          # The popup UI
├── popup.js            # Popup logic
└── icons/              # Extension icons
```

## How it works

Three main parts:

1. **background.js** - Creates the "Extract Data" menu item and saves data
2. **content.js** - Runs on webpages, extracts data when you click "Extract Data"
3. **popup.js** - Shows the data when you click the extension icon

They communicate using Chrome's message passing:
- You right-click → background.js tells content.js to extract
- content.js extracts data → sends to background.js
- background.js saves it → popup.js displays it

## Tech Stack

- Vanilla JavaScript (no React, Vue, etc.)
- Custom CSS (Tailwind was blocked by Chrome's security policy)
- Manifest V3
- Chrome APIs: contextMenus, storage, downloads, notifications

## Development

Icons are already generated. Just load the extension.

If you want to regenerate icons:
```bash
python3 create_icons.py
```

To verify everything is set up:
```bash
./verify_installation.sh
```

## Troubleshooting Tips

- Always check the console (F12) on the webpage
- Check the service worker console at `chrome://extensions/`
- Refresh pages after installing or updating the extension
- Test on simple sites first (like example.com)

## Permissions

- `contextMenus` - For the right-click menu
- `storage` - To save extraction history
- `downloads` - To download CSV files
- `activeTab` - To access the current tab
- `notifications` - To show success/error messages
- `<all_urls>` - To run on all websites

Minimal permissions, no tracking, no external servers.

## Files

Core files:
- `manifest.json`, `background.js`, `content.js`, `popup.html`, `popup.js`

Documentation:
- `USER_GUIDE.md` - Detailed usage guide
- `QUICK_FIX.md` - Recent bug fixes
- `DEBUGGING.md` - Troubleshooting steps

Run `./verify_installation.sh` to check if everything is set up correctly.

## Known Limitations

- Max 50 history entries (to prevent storage bloat)
- Text content truncated at 5000 characters
- Can't run on chrome:// pages (browser security)
- Requires page refresh after installation

## License

MIT - Do whatever you want with it.

## Contributing

This is a simple project. If you find bugs or want to add features, just edit the files and test it.

The code is commented, so it should be easy to follow.

---

Made with Vanilla JS. No build tools, no frameworks, no dependencies.
