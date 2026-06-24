'use strict';
chrome.runtime.onStartup.addListener(() => {
  console.log('[TTD BG] Browser startup');

  chrome.alarms.create('sessionMonitor', {
    periodInMinutes: SESSION_CHECK_INTERVAL
  });

  releaseMonitorLoop();
});

chrome.alarms.onAlarm.addListener(async (alarm) => {

  if (alarm.name === 'sessionMonitor') {
    await checkSession();
  }

});

// ─────────────────────────────────────────────────────────────
// MESSAGE LISTENER
// ─────────────────────────────────────────────────────────────

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === 'manualReleaseTrigger') {

    triggerAutomation()
      .then(() => sendResponse({ success: true }))
      .catch(err => sendResponse({ success: false, error: err.message }));

    return true;
  }

  if (request.action === 'getBackgroundStatus') {

    chrome.storage.local.get([
      'currentISTTime',
      'sessionExpired'
    ]).then(data => {
      sendResponse({
        currentISTTime: data.currentISTTime || '--:--:--',
        sessionExpired: data.sessionExpired || false,
        automationRunning
      });
    });

    return true;
  }

});