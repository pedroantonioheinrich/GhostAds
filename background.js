chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ blockedCount: 0 });
});

chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((info) => {
  chrome.storage.local.get(["blockedCount"], (result) => {
    let newCount = (result.blockedCount || 0) + 1;
    chrome.storage.local.set({ blockedCount: newCount });
  });
});
