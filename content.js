// Content Script - Runs on every webpage
// Responsibilities:
// 1. Track right-clicked elements
// 2. Extract text, images, and links from selected elements
// 3. Send extracted data back to background script

// Store reference to the last right-clicked element
let lastRightClickedElement = null;

// Listen for right-click (contextmenu) events to track the clicked element
document.addEventListener("contextmenu", (event) => {
  lastRightClickedElement = event.target;
  console.log("Right-clicked element:", lastRightClickedElement);
}, true);

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extractData") {
    console.log("Extracting data from element...");

    // Extract data from the right-clicked element
    const extractedData = extractDataFromElement(lastRightClickedElement);

    // Send response back to background script
    sendResponse({
      success: true,
      data: extractedData
    });

    return true; // Keep message channel open for async response
  }
});

/**
 * Extract text, images, and links from a DOM element
 * @param {HTMLElement} element - The element to extract data from
 * @returns {Object} - Extracted data object
 */
function extractDataFromElement(element) {
  if (!element) {
    return {
      url: window.location.href,
      elementType: "unknown",
      textContent: "",
      images: [],
      links: []
    };
  }

  // Get element type and tag name
  const elementType = element.tagName.toLowerCase();
  const elementId = element.id ? `#${element.id}` : "";
  const elementClass = element.className ? `.${element.className.split(" ").join(".")}` : "";
  const elementSelector = `${elementType}${elementId}${elementClass}`;

  // Extract text content (clean and trim)
  let textContent = "";
  if (element.innerText) {
    textContent = element.innerText.trim();
  } else if (element.textContent) {
    textContent = element.textContent.trim();
  }

  // If text is too long, truncate it
  if (textContent.length > 5000) {
    textContent = textContent.substring(0, 5000) + "... (truncated)";
  }

  // Extract all images within the element (including the element itself if it's an image)
  const images = extractImages(element);

  // Extract all links within the element (including the element itself if it's a link)
  const links = extractLinks(element);

  return {
    url: window.location.href,
    pageTitle: document.title,
    elementType: elementType,
    elementSelector: elementSelector,
    textContent: textContent,
    images: images,
    links: links
  };
}

/**
 * Extract all image URLs from an element
 * @param {HTMLElement} element - The element to search for images
 * @returns {Array} - Array of image objects with src and alt
 */
function extractImages(element) {
  const images = [];

  // Check if the element itself is an image
  if (element.tagName.toLowerCase() === "img") {
    images.push({
      src: element.src || element.getAttribute("data-src") || "",
      alt: element.alt || "No alt text",
      title: element.title || ""
    });
  }

  // Find all img tags within the element
  const imgElements = element.querySelectorAll("img");
  imgElements.forEach((img) => {
    const src = img.src || img.getAttribute("data-src") || "";
    if (src && !images.some(existing => existing.src === src)) {
      images.push({
        src: src,
        alt: img.alt || "No alt text",
        title: img.title || ""
      });
    }
  });

  // Also check for background images in CSS
  const computedStyle = window.getComputedStyle(element);
  const backgroundImage = computedStyle.backgroundImage;
  if (backgroundImage && backgroundImage !== "none") {
    const urlMatch = backgroundImage.match(/url\(["']?([^"']*)["']?\)/);
    if (urlMatch && urlMatch[1]) {
      const bgUrl = urlMatch[1];
      if (!images.some(existing => existing.src === bgUrl)) {
        images.push({
          src: bgUrl,
          alt: "Background image",
          title: ""
        });
      }
    }
  }

  return images;
}

/**
 * Extract all links from an element
 * @param {HTMLElement} element - The element to search for links
 * @returns {Array} - Array of link objects with href and text
 */
function extractLinks(element) {
  const links = [];

  // Check if the element itself is a link
  if (element.tagName.toLowerCase() === "a") {
    const href = element.href;
    if (href) {
      links.push({
        href: href,
        text: element.innerText.trim() || element.textContent.trim() || "No text",
        title: element.title || ""
      });
    }
  }

  // Find all anchor tags within the element
  const linkElements = element.querySelectorAll("a");
  linkElements.forEach((link) => {
    const href = link.href;
    if (href && !links.some(existing => existing.href === href)) {
      links.push({
        href: href,
        text: link.innerText.trim() || link.textContent.trim() || "No text",
        title: link.title || ""
      });
    }
  });

  return links;
}

// Log that content script is loaded
console.log("Web Scraper Assistant content script loaded");
