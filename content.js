let isInspecting = false;

// Function to handle the click-to-locate functionality
function activateLocator() {
  if (isInspecting) {
    return;
  }
  isInspecting = true;
  document.body.style.cursor = 'crosshair';

  // Add event listeners for mouseover and click
  document.addEventListener('mouseover', highlightElement);
  document.addEventListener('click', locateElement, true);
  document.addEventListener('keydown', deactivateLocatorOnEsc);
}

// Function to deactivate the locator
function deactivateLocator() {
  if (!isInspecting) {
    return;
  }
  isInspecting = false;
  document.body.style.cursor = 'default';
  removeHighlight();

  // Remove event listeners
  document.removeEventListener('mouseover', highlightElement);
  document.removeEventListener('click', locateElement, true);
  document.removeEventListener('keydown', deactivateLocatorOnEsc);
}

// Highlight element on mouseover
function highlightElement(e) {
  if (!isInspecting) {
    return;
  }
  const target = e.target;
  // Add a highlight style to the element
  target.style.outline = '2px solid #f00';
  target.style.outlineOffset = '-2px';

  // Remove highlight from the previous element
  if (window.lastHighlighted) {
    window.lastHighlighted.style.outline = '';
    window.lastHighlighted.style.outlineOffset = '';
  }
  window.lastHighlighted = target;
}

// Remove highlight from the last highlighted element
function removeHighlight() {
  if (window.lastHighlighted) {
    window.lastHighlighted.style.outline = '';
    window.lastHighlighted.style.outlineOffset = '';
    window.lastHighlighted = null;
  }
}

// Send element information to the background script
function locateElement(e) {
  if (!isInspecting) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();

  const target = e.target;
  const location = {
    tagName: target.tagName,
    id: target.id,
    className: target.className,
    // more details can be added here
  };

  // Send a message to the background script with the element's details
  chrome.runtime.sendMessage({ type: 'locate', location });

  deactivateLocator();
}

// Deactivate locator on 'Escape' key press
function deactivateLocatorOnEsc(e) {
  if (e.key === 'Escape') {
    deactivateLocator();
  }
}

// Listen for a message from the popup to activate the locator
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'activate') {
    activateLocator();
    sendResponse({ success: true });
  }
});
