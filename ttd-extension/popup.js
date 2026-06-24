// TTD Darshan Auto-Fill Pro - Popup Script v3
'use strict';

const MAX_PILGRIMS = 6;

let backgroundStatusInterval = null;

// ─────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', async () => {

  setupTabs();

  buildPilgrimCards();

  await loadAllData();

  attachListeners();

  startBackgroundStatusPolling();

});

// ─────────────────────────────────────────────────────────────
// TABS
// ─────────────────────────────────────────────────────────────

function setupTabs() {

  document.querySelectorAll('.tab').forEach(tab => {

    tab.addEventListener('click', () => {

      document.querySelectorAll('.tab').forEach(t => {
        t.classList.remove('active');
      });

      document.querySelectorAll('.tab-content').forEach(c => {
        c.classList.remove('active');
      });

      tab.classList.add('active');

      document
        .getElementById('tab-' + tab.dataset.tab)
        .classList.add('active');

    });

  });

}

// ─────────────────────────────────────────────────────────────
// BACKGROUND STATUS POLLING
// ─────────────────────────────────────────────────────────────

function startBackgroundStatusPolling() {

  if (backgroundStatusInterval) {
    clearInterval(backgroundStatusInterval);
  }

  backgroundStatusInterval = setInterval(async () => {

    try {

      const status = await chrome.runtime.sendMessage({
        action: 'getBackgroundStatus'
      });

      const timerEl = document.getElementById('istClock');

      if (timerEl) {
        timerEl.textContent = status.currentISTTime || '--:--:--';
      }

      const sessionEl = document.getElementById('sessionState');

      if (sessionEl) {

        sessionEl.textContent = status.sessionExpired
          ? 'Expired'
          : 'Active';

        sessionEl.style.color = status.sessionExpired
          ? '#C62828'
          : '#2E7D32';
      }

      const automationEl = document.getElementById('automationState');

      if (automationEl) {

        automationEl.textContent = status.automationRunning
          ? 'Running'
          : 'Idle';

        automationEl.style.color = status.automationRunning
          ? '#1565C0'
          : '#5C3D2E';
      }

    } catch (e) {
      console.error('[TTD Popup] Polling error:', e);
    }

  }, 1000);

}

// ─────────────────────────────────────────────────────────────
// PILGRIM CARD BUILDER
// ─────────────────────────────────────────────────────────────

function buildPilgrimCards() {

  const list = document.getElementById('pilgrimList');

  list.innerHTML = '';

  for (let i = 0; i < MAX_PILGRIMS; i++) {
    list.appendChild(createCard(i));
  }

}

function createCard(i) {

  const card = document.createElement('div');

  card.className = 'pilgrim-card' + (i > 0 ? ' collapsed' : '');

  card.id = `card_${i}`;

  card.innerHTML = `

    <div class="pilgrim-card-header" data-index="${i}">

      <div class="pilgrim-card-title">
        <span class="filled-dot" id="dot_${i}"></span>
        Pilgrim ${i + 1}
      </div>

      <div class="pilgrim-card-actions">
        <button class="btn-clear-pilgrim" data-clear="${i}">Clear</button>
        <span class="collapse-arrow">▼</span>
      </div>

    </div>

    <div class="pilgrim-card-body">

      <div class="field-group field-full">
        <label for="name_${i}">Full Name *</label>
        <input
          type="text"
          id="name_${i}"
          maxlength="80"
          autocomplete="off"
        />
      </div>

      <div class="field-group">
        <label for="age_${i}">Age *</label>
        <input
          type="number"
          id="age_${i}"
          min="1"
          max="120"
        />
      </div>

      <div class="field-group">
        <label for="gender_${i}">Gender *</label>

        <select id="gender_${i}">
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Transgender">Transgender</option>
        </select>
      </div>

      <div class="field-group">
        <label for="idType_${i}">Photo ID Type *</label>

        <select id="idType_${i}">
          <option value="">Select</option>
          <option value="Aadhaar Card">Aadhaar Card</option>
          <option value="Passport">Passport</option>
        </select>
      </div>

      <div class="field-group">
        <label for="idNumber_${i}">Photo ID Number *</label>

        <input
          type="text"
          id="idNumber_${i}"
          maxlength="20"
          autocomplete="off"
        />
      </div>

    </div>
  `;

  card.querySelector('.pilgrim-card-header')
    .addEventListener('click', (e) => {

      if (e.target.classList.contains('btn-clear-pilgrim')) {
        return;
      }

      card.classList.toggle('collapsed');

    });

  ['name', 'age', 'gender', 'idType', 'idNumber']
    .forEach(field => {

      const el = card.querySelector(`#${field}_${i}`);

      el.addEventListener('input', () => updateDot(i));

      el.addEventListener('change', () => updateDot(i));

    });

  return card;

}

function updateDot(i) {

  const name = document
    .getElementById(`name_${i}`)
    ?.value
    ?.trim();

  const dot = document.getElementById(`dot_${i}`);

  if (dot) {
    dot.classList.toggle('active', !!name);
  }

}

// ─────────────────────────────────────────────────────────────
// DATA PERSISTENCE
// ─────────────────────────────────────────────────────────────

async function loadAllData() {

  const result = await chrome.storage.local.get([
    'pilgrims',
    'settings'
  ]);

  const pilgrims = result.pilgrims || [];

  const settings = result.settings || {
    autoClickContinue: true,
    autoClickPayNow: true,
    preferredSlot: '',
    refreshInterval: '1000'
  };

  for (let i = 0; i < MAX_PILGRIMS; i++) {

    const p = pilgrims[i];

    if (!p) continue;

    setField(`name_${i}`, p.name);
    setField(`age_${i}`, p.age);
    setField(`gender_${i}`, p.gender);
    setField(`idType_${i}`, p.idType);
    setField(`idNumber_${i}`, p.idNumber);

    updateDot(i);

    if (p.name) {
      document
        .getElementById(`card_${i}`)
        ?.classList.remove('collapsed');
    }

  }

  document.getElementById('optContinue').checked =
    settings.autoClickContinue !== false;

  document.getElementById('optPayNow').checked =
    settings.autoClickPayNow !== false;

  setField(
    'preferredSlot',
    settings.preferredSlot || ''
  );

  setField(
    'refreshInterval',
    settings.refreshInterval || '1000'
  );

}

function setField(id, value) {

  const el = document.getElementById(id);

  if (
    el &&
    value !== undefined &&
    value !== null
  ) {
    el.value = value;
  }

}

async function saveAllData() {

  const pilgrims = [];

  for (let i = 0; i < MAX_PILGRIMS; i++) {

    const name =
      document
        .getElementById(`name_${i}`)
        ?.value
        ?.trim() || '';

    pilgrims.push(name ? {

      name,

      age:
        document
          .getElementById(`age_${i}`)
          ?.value
          ?.trim() || '',

      gender:
        document
          .getElementById(`gender_${i}`)
          ?.value || '',

      idType:
        document
          .getElementById(`idType_${i}`)
          ?.value || '',

      idNumber:
        document
          .getElementById(`idNumber_${i}`)
          ?.value
          ?.trim() || '',

    } : null);

  }

  const settings = {

    autoClickContinue:
      document.getElementById('optContinue').checked,

    autoClickPayNow:
      document.getElementById('optPayNow').checked,

    preferredSlot:
      document.getElementById('preferredSlot')?.value || '',

    refreshInterval:
      document.getElementById('refreshInterval')?.value || '1000'

  };

  await chrome.storage.local.set({
    pilgrims,
    settings
  });

}

// ─────────────────────────────────────────────────────────────
// LISTENERS
// ─────────────────────────────────────────────────────────────

function attachListeners() {

  document.getElementById('btnSave')
    .addEventListener('click', async () => {

      await saveAllData();

      showBanner(
        'success',
        '✅ Pilgrim details saved!'
      );

    });

  document.getElementById('btnAutoFill')
    .addEventListener('click', triggerAutoFill);

  document.getElementById('btnReleaseTrigger')
    ?.addEventListener('click', async () => {

      showBanner(
        'running',
        '⚡ Triggering release-time automation...'
      );

      try {

        const response = await chrome.runtime.sendMessage({
          action: 'manualReleaseTrigger'
        });

        if (response.success) {

          showBanner(
            'success',
            '✅ Release engine triggered'
          );

        } else {

          showBanner(
            'error',
            '❌ Trigger failed'
          );

        }

      } catch (e) {

        showBanner(
          'error',
          e.message
        );

      }

    });

  document.getElementById('btnClearAll')
    .addEventListener('click', async () => {

      if (!confirm('Clear all pilgrim data?')) {
        return;
      }

      await chrome.storage.local.remove('pilgrims');

      buildPilgrimCards();

      showBanner(
        'success',
        '🗑️ All data cleared'
      );

    });

  document.getElementById('pilgrimList')
    .addEventListener('click', (e) => {

      const idx = e.target.dataset.clear;

      if (idx === undefined) return;

      const i = parseInt(idx);

      ['name', 'age', 'gender', 'idType', 'idNumber']
        .forEach(f => {

          const el = document.getElementById(`${f}_${i}`);

          if (el) {
            el.value = '';
          }

        });

      updateDot(i);

      showBanner(
        'success',
        `🗑️ Pilgrim ${i + 1} cleared`
      );

    });

  [
    'optContinue',
    'optPayNow',
    'preferredSlot',
    'refreshInterval'
  ].forEach(id => {

    document
      .getElementById(id)
      ?.addEventListener('change', saveAllData);

  });

  chrome.runtime.onMessage.addListener((msg) => {

    if (msg.action === 'statusUpdate') {

      showBanner(
        msg.type,
        msg.message,
        msg.type === 'success' || msg.type === 'error'
          ? 6000
          : 0
      );

    }

  });

}

// ─────────────────────────────────────────────────────────────
// AUTOFILL
// ─────────────────────────────────────────────────────────────

async function triggerAutoFill() {

  await saveAllData();

  const result = await chrome.storage.local.get([
    'pilgrims',
    'settings'
  ]);

  const pilgrims =
    (result.pilgrims || [])
      .filter(p => p && p.name);

  const settings = result.settings || {};

  if (pilgrims.length === 0) {

    showBanner(
      'error',
      '⚠️ No pilgrim data saved.'
    );

    return;
  }

  const tabs = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const tab = tabs[0];

  if (!tab || !tab.url) {

    showBanner(
      'error',
      '❌ No active tab found'
    );

    return;
  }

  if (!tab.url.includes('ttdevasthanams.ap.gov.in')) {

    showBanner(
      'error',
      '⚠️ Open the TTD website first'
    );

    return;
  }

  showBanner(
    'running',
    `⚡ Starting auto-fill for ${pilgrims.length} pilgrim(s)...`
  );

  try {

    const resp = await chrome.tabs.sendMessage(
      tab.id,
      {
        action: 'autoFill',
        pilgrims,
        options: settings
      }
    );

    handleResponse(resp);

  } catch (e) {

    showBanner(
      'error',
      '❌ ' + e.message
    );

  }

}

function handleResponse(resp) {

  if (!resp) {

    showBanner(
      'error',
      '❌ No response from page.'
    );

    return;
  }

  if (resp.success) {

    if (resp.warning) {

      showBanner(
        'warning',
        `⚠️ ${resp.warning}`
      );

    } else {

      showBanner(
        'success',
        `✅ Done! ${resp.filled || '?'} pilgrim(s) filled.`
      );

    }

  } else {

    showBanner(
      'error',
      `❌ ${resp.error || 'Auto-fill failed'}`
    );

  }

}

// ─────────────────────────────────────────────────────────────
// BANNER
// ─────────────────────────────────────────────────────────────

let bannerTimer = null;

function showBanner(type, message, duration = 5000) {

  const banner = document.getElementById('statusBanner');

  banner.textContent = message;

  banner.className = `status-banner ${type}`;

  banner.classList.remove('hidden');

  if (bannerTimer) {
    clearTimeout(bannerTimer);
  }

  if (duration > 0) {

    bannerTimer = setTimeout(() => {
      banner.classList.add('hidden');
    }, duration);

  }

}