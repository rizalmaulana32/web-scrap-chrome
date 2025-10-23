// Popup Script - Handles UI interactions and displays extracted data
// Responsibilities:
// 1. Load and display the latest extraction data
// 2. Load and display extraction history
// 3. Handle CSV download
// 4. Handle history clearing

// Global variable to store current extraction data
let currentExtraction = null;
let extractionHistory = [];

// Initialize popup when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  loadLatestExtraction();
  loadHistory();
  setupEventListeners();
});

/**
 * Set up event listeners for buttons
 */
function setupEventListeners() {
  // Download CSV button
  const downloadBtn = document.getElementById("downloadCsvBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadAsCSV);
  }

  // Clear history button
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener("click", clearHistory);
  }
}

/**
 * Load the latest extraction data from storage
 */
function loadLatestExtraction() {
  chrome.runtime.sendMessage({ action: "getLastExtraction" }, (response) => {
    if (response && response.data) {
      currentExtraction = response.data;
      displayExtraction(currentExtraction);
    } else {
      // No extraction data available yet
      document.getElementById("instructionsSection").classList.remove("hidden");
      document.getElementById("latestExtractionSection").classList.add("hidden");
    }
  });
}

/**
 * Load extraction history from storage
 */
function loadHistory() {
  chrome.runtime.sendMessage({ action: "getHistory" }, (response) => {
    if (response && response.history) {
      extractionHistory = response.history;
      displayHistory(extractionHistory);
    }
  });
}

/**
 * Display extraction data in the UI
 * @param {Object} data - Extraction data object
 */
function displayExtraction(data) {
  if (!data) return;

  // Hide instructions and show extraction section
  document.getElementById("instructionsSection").classList.add("hidden");
  document.getElementById("latestExtractionSection").classList.remove("hidden");

  const container = document.getElementById("extractionData");

  // Format timestamp
  const timestamp = new Date(data.timestamp).toLocaleString();

  // Build HTML content
  let html = `
    <div>
      <!-- Metadata -->
      <div class="extraction-meta">
        <div class="text-xs text-gray-500 mb-1">Extracted on ${timestamp}</div>
        <div class="text-sm font-semibold text-gray-700">Page: ${escapeHtml(data.pageTitle || "Unknown")}</div>
        <div class="text-xs text-blue-600 truncate">${escapeHtml(data.url)}</div>
        <div class="text-xs text-gray-600">Element: <code>${escapeHtml(data.elementType || "unknown")}</code></div>
      </div>
  `;

  // Text Content
  if (data.textContent && data.textContent.trim().length > 0) {
    html += `
      <div class="extraction-section">
        <h3>
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path>
          </svg>
          Text Content
        </h3>
        <div class="text-content custom-scrollbar">
          ${escapeHtml(data.textContent).replace(/\n/g, '<br>')}
        </div>
      </div>
    `;
  }

  // Images
  if (data.images && data.images.length > 0) {
    html += `
      <div class="extraction-section">
        <h3>
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
          Images (${data.images.length})
        </h3>
        <div>
          ${data.images.map((img, idx) => `
            <div class="item-box">
              <div class="font-semibold text-gray-600">Image ${idx + 1}</div>
              <a href="${escapeHtml(img.src)}" target="_blank">${escapeHtml(img.src)}</a>
              ${img.alt && img.alt !== "No alt text" ? `<div class="text-gray-500">Alt: ${escapeHtml(img.alt)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Links
  if (data.links && data.links.length > 0) {
    html += `
      <div class="extraction-section">
        <h3>
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
          </svg>
          Links (${data.links.length})
        </h3>
        <div>
          ${data.links.map((link, idx) => `
            <div class="item-box">
              <div class="font-semibold text-gray-700">${escapeHtml(link.text || `Link ${idx + 1}`)}</div>
              <a href="${escapeHtml(link.href)}" target="_blank">${escapeHtml(link.href)}</a>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;
}

/**
 * Display extraction history in the UI
 * @param {Array} history - Array of extraction objects
 */
function displayHistory(history) {
  const container = document.getElementById("historyContainer");
  const emptyMessage = document.getElementById("emptyHistoryMessage");

  if (!history || history.length === 0) {
    // Clear container and show empty message
    container.innerHTML = '<div id="emptyHistoryMessage" class="text-center text-gray-500 text-sm py-8">No extraction history yet. Start by right-clicking any element!</div>';
    return;
  }

  // Hide empty message if it exists
  if (emptyMessage) {
    emptyMessage.classList.add("hidden");
  }

  // Build history items HTML
  const html = history.map((item, index) => {
    const timestamp = new Date(item.timestamp).toLocaleString();
    const textPreview = item.textContent
      ? item.textContent.substring(0, 50) + (item.textContent.length > 50 ? '...' : '')
      : 'No text content';

    return `
      <div class="history-item" data-index="${index}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.25rem;">
          <div class="text-xs font-semibold text-gray-700">${escapeHtml(item.pageTitle || "Unknown Page")}</div>
          <div class="text-xs text-gray-500">${timestamp}</div>
        </div>
        <div class="text-xs text-gray-600 mb-1 truncate">${escapeHtml(textPreview)}</div>
        <div style="display: flex; gap: 0.5rem;" class="text-xs text-gray-500">
          <span>📝 ${item.textContent ? '✓' : '×'}</span>
          <span>🖼️ ${item.images?.length || 0}</span>
          <span>🔗 ${item.links?.length || 0}</span>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;

  // Add click listeners to history items
  const historyItems = container.querySelectorAll('[data-index]');
  historyItems.forEach((item) => {
    item.addEventListener('click', () => {
      const index = parseInt(item.getAttribute('data-index'));
      currentExtraction = history[index];
      displayExtraction(currentExtraction);

      // Scroll to top to see the extraction
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/**
 * Download current extraction as CSV file
 */
function downloadAsCSV() {
  if (!currentExtraction) {
    alert("No extraction data available to download.");
    return;
  }

  // Prepare CSV content
  let csvContent = "data:text/csv;charset=utf-8,";

  // Add headers
  csvContent += "Type,Content,Additional Info\n";

  // Add page info
  csvContent += `"Page Title","${escapeCsv(currentExtraction.pageTitle || '')}",""\n`;
  csvContent += `"Page URL","${escapeCsv(currentExtraction.url || '')}",""\n`;
  csvContent += `"Element Type","${escapeCsv(currentExtraction.elementType || '')}",""\n`;
  csvContent += `"Timestamp","${escapeCsv(currentExtraction.timestamp || '')}",""\n`;
  csvContent += "\n";

  // Add text content
  if (currentExtraction.textContent) {
    csvContent += `"Text Content","${escapeCsv(currentExtraction.textContent)}",""\n`;
    csvContent += "\n";
  }

  // Add images
  if (currentExtraction.images && currentExtraction.images.length > 0) {
    csvContent += "Image,URL,Alt Text\n";
    currentExtraction.images.forEach((img, idx) => {
      csvContent += `"Image ${idx + 1}","${escapeCsv(img.src)}","${escapeCsv(img.alt || '')}"\n`;
    });
    csvContent += "\n";
  }

  // Add links
  if (currentExtraction.links && currentExtraction.links.length > 0) {
    csvContent += "Link,URL,Text\n";
    currentExtraction.links.forEach((link, idx) => {
      csvContent += `"Link ${idx + 1}","${escapeCsv(link.href)}","${escapeCsv(link.text || '')}"\n`;
    });
  }

  // Create download link
  const encodedUri = encodeURI(csvContent);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `web-scraper-data-${timestamp}.csv`;

  // Use Chrome Downloads API
  chrome.downloads.download({
    url: encodedUri,
    filename: filename,
    saveAs: true
  }, (downloadId) => {
    if (chrome.runtime.lastError) {
      console.error("Download error:", chrome.runtime.lastError);
      alert("Failed to download CSV file.");
    } else {
      console.log("Download started with ID:", downloadId);
    }
  });
}

/**
 * Clear all extraction history
 */
function clearHistory() {
  if (confirm("Are you sure you want to clear all extraction history?")) {
    chrome.runtime.sendMessage({ action: "clearHistory" }, (response) => {
      if (response && response.success) {
        // Update local variables
        extractionHistory = [];
        currentExtraction = null;

        // Update UI immediately
        displayHistory([]);

        // Clear the latest extraction display
        const latestSection = document.getElementById("latestExtractionSection");
        const instructionsSection = document.getElementById("instructionsSection");

        if (latestSection) {
          latestSection.classList.add("hidden");
        }
        if (instructionsSection) {
          instructionsSection.classList.remove("hidden");
        }

        console.log("History cleared successfully");
      } else {
        console.error("Failed to clear history");
      }
    });
  }
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Escape CSV special characters
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeCsv(text) {
  if (!text) return '';
  // Escape double quotes by doubling them
  return text.replace(/"/g, '""');
}
