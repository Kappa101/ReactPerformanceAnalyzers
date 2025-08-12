document.addEventListener('DOMContentLoaded', () => {
  const locateBtn = document.getElementById('locateBtn');

  locateBtn.addEventListener('click', () => {
    // Get the current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      // Send a message to the content script of the active tab
      chrome.tabs.sendMessage(tabs[0].id, { type: 'activate' }, (response) => {
        if (chrome.runtime.lastError) {
          // Handle the case where the content script is not available
          console.error(chrome.runtime.lastError.message);
        } else if (response && response.success) {
          // Close the popup once the locator is activated
          window.close();
        }
      });
    });
  });
});
