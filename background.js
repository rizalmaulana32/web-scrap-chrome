// Background Service Worker (Manifest V3)
// Responsibilities:
// 1. Create and manage context menu items
// 2. Handle messages from content scripts
// 3. Store extracted data in chrome.storage.local
// 4. Coordinate between content scripts and popup

// Store the last right-clicked element's data globally
let lastClickedElement = null;

// Create context menu when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "extractData",
    title: "Extract Data",
    contexts: ["all"] // Show on all contexts (page, selection, link, image, etc.)
  });

  console.log("Web Scraper Assistant installed successfully");
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "extractData") {
    console.log("Extract Data clicked, sending message to tab:", tab.id);

    // Send message to content script to extract data from the clicked element
    chrome.tabs.sendMessage(
      tab.id,
      { action: "extractData" },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error("Error sending message:", chrome.runtime.lastError.message);

          // Show user-friendly notification
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon48.png',
            title: 'Web Scraper Assistant',
            message: 'Please refresh the page and try again. The content script may not be loaded.'
          });
          return;
        }

        if (response && response.success) {
          console.log("Data extraction successful");
          // Store the extracted data with timestamp
          saveExtractedData(response.data);

          // Show success notification
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon48.png',
            title: 'Web Scraper Assistant',
            message: 'Data extracted successfully! Click the extension icon to view.'
          });
        } else {
          console.error("No response or extraction failed");
        }
      }
    );
  }
});

// Save extracted data to chrome.storage.local
function saveExtractedData(data) {
  const extractionEntry = {
    id: Date.now(), // Unique ID based on timestamp
    timestamp: new Date().toISOString(),
    url: data.url,
    elementType: data.elementType,
    textContent: data.textContent,
    images: data.images,
    links: data.links
  };

  // Retrieve existing history and add new entry
  chrome.storage.local.get(["extractionHistory"], (result) => {
    let history = result.extractionHistory || [];

    // Add new entry at the beginning
    history.unshift(extractionEntry);

    // Keep only last 50 entries to avoid storage bloat
    if (history.length > 50) {
      history = history.slice(0, 50);
    }

    // Save updated history
    chrome.storage.local.set({ extractionHistory: history }, () => {
      console.log("Extraction data saved successfully");

      // Also store as "lastExtraction" for quick access in popup
      chrome.storage.local.set({ lastExtraction: extractionEntry });
    });
  });
}

// Listen for messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getLastExtraction") {
    // Popup requesting the last extraction data
    chrome.storage.local.get(["lastExtraction"], (result) => {
      sendResponse({ data: result.lastExtraction || null });
    });
    return true; // Keep channel open for async response
  }

  if (request.action === "getHistory") {
    // Popup requesting full extraction history
    chrome.storage.local.get(["extractionHistory"], (result) => {
      sendResponse({ history: result.extractionHistory || [] });
    });
    return true; // Keep channel open for async response
  }

  if (request.action === "clearHistory") {
    // Clear all extraction history
    chrome.storage.local.set({
      extractionHistory: [],
      lastExtraction: null
    }, () => {
      sendResponse({ success: true });
    });
    return true; // Keep channel open for async response
  }
});
