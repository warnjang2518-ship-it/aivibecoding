/* ==========================================================================
   AI Vibe Code — Automatic Google Sheets Storage & Offline-First Queue
   Target Google Sheet ID: 1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k
   ========================================================================== */

(function () {
  'use strict';

  var SHEET_ID = '1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k';
  // Deployed Google Apps Script Web App URL for automatic data collection.
  var DEFAULT_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyR2ubjI3WjTzM7AySpnJMG_RgZtbjxvK8ki0RgA5Iiu3Kwut1rZeKLa0bW1Hvdvv_C/exec';

  var KEY_URL = 'vibe_gsheet_webapp_url';
  var KEY_QUEUE = 'vibe_sheet_queue';
  var KEY_ARCHIVE = 'vibe_sheet_archive';
  var KEY_SENT = 'vibe_sheet_sent_count';
  var KEY_AUTOSYNC = 'vibe_sheet_autosync';

  var isFlushing = false;

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th';
  }

  function getDict() {
    var data = window.I18N_DATA || {};
    return data[getLang()] || data.th;
  }

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getWebAppUrl() {
    try {
      var saved = localStorage.getItem(KEY_URL);
      if (saved && saved.trim()) return saved.trim();
    } catch (e) {}
    return DEFAULT_WEB_APP_URL;
  }

  function setWebAppUrl(url) {
    try {
      localStorage.setItem(KEY_URL, (url || '').trim());
    } catch (e) {}
  }

  function isAutoSyncEnabled() {
    try {
      var val = localStorage.getItem(KEY_AUTOSYNC);
      return val === null ? true : val === 'true';
    } catch (e) {
      return true;
    }
  }

  function setAutoSyncEnabled(enabled) {
    try {
      localStorage.setItem(KEY_AUTOSYNC, String(Boolean(enabled)));
    } catch (e) {}
  }

  function makeRecordId() {
    return 'vibe_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  }

  function getContextMeta() {
    var doc = document.documentElement;
    return {
      language: doc.getAttribute('lang') || 'th',
      theme: doc.getAttribute('data-theme') || 'light',
      template: doc.getAttribute('data-template') || 'academic',
      fontSize: doc.getAttribute('data-font-size') || 'md'
    };
  }

  function updateStatusUi() {
    var dict = getDict();
    var c = dict.collect;
    if (!c) return;

    var url = getWebAppUrl();
    var queue = readJson(KEY_QUEUE, []);
    var sentCount = parseInt(localStorage.getItem(KEY_SENT) || '0', 10) || 0;

    var dot = document.getElementById('syncStatusDot');
    var text = document.getElementById('syncStatusText');
    var counts = document.getElementById('syncCountsText');

    if (dot) dot.classList.toggle('is-pending', !url || queue.length > 0);
    if (text) text.textContent = url ? c.statusConnected : c.statusLocalQueue;
    if (counts) {
      counts.textContent =
        c.queueCountPrefix + ' ' + queue.length + ' ' + c.unitItems +
        ' • ' + c.sentCountPrefix + ' ' + sentCount + ' ' + c.unitItems;
    }
  }

  function showFeedback(message, kind) {
    var box = document.getElementById('collectFeedback');
    if (!box) return;
    box.textContent = message;
    box.className = 'sync-feedback ' + (kind === 'success' ? 'is-success' : 'is-info');
    box.classList.remove('is-hidden');
  }

  function enqueue(sheetName, dataObj, forceRecord) {
    if (!forceRecord && !isAutoSyncEnabled()) {
      return null;
    }

    var record = {
      recordId: makeRecordId(),
      timestamp: new Date().toISOString(),
      sheet: sheetName,
      data: dataObj || {}
    };

    var queue = readJson(KEY_QUEUE, []);
    queue.push(record);
    if (queue.length > 200) queue = queue.slice(queue.length - 200);
    writeJson(KEY_QUEUE, queue);

    var archive = readJson(KEY_ARCHIVE, []);
    archive.push(record);
    if (archive.length > 250) archive = archive.slice(archive.length - 250);
    writeJson(KEY_ARCHIVE, archive);

    updateStatusUi();

    if (navigator.onLine && getWebAppUrl()) {
      return flushQueue();
    }
    return Promise.resolve({ queuedOnly: true, record: record });
  }

  function flushQueue() {
    var url = getWebAppUrl();
    var queue = readJson(KEY_QUEUE, []);
    if (!url || !queue.length || !navigator.onLine || isFlushing) {
      updateStatusUi();
      return Promise.resolve({ synced: 0, remaining: queue.length });
    }

    isFlushing = true;
    var batch = queue.slice();

    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ sheetId: SHEET_ID, items: batch })
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (json) {
        if (!json || json.ok !== true) {
          throw new Error((json && json.error) || 'Apps Script error');
        }
        var sentIds = {};
        batch.forEach(function (it) { sentIds[it.recordId] = true; });
        var latestQueue = readJson(KEY_QUEUE, []).filter(function (it) {
          return !sentIds[it.recordId];
        });
        writeJson(KEY_QUEUE, latestQueue);

        var prevSent = parseInt(localStorage.getItem(KEY_SENT) || '0', 10) || 0;
        try {
          localStorage.setItem(KEY_SENT, String(prevSent + batch.length));
        } catch (e) {}

        isFlushing = false;
        updateStatusUi();
        return { synced: batch.length, remaining: latestQueue.length };
      })
      .catch(function () {
        isFlushing = false;
        updateStatusUi();
        return { synced: 0, remaining: readJson(KEY_QUEUE, []).length, error: true };
      });
  }

  function exportCsv() {
    var archive = readJson(KEY_ARCHIVE, []);
    var rows = [['Timestamp', 'RecordID', 'SheetTab', 'PayloadJSON']];
    archive.forEach(function (item) {
      rows.push([
        item.timestamp || '',
        item.recordId || '',
        item.sheet || '',
        JSON.stringify(item.data || {})
      ]);
    });

    var csvText = rows
      .map(function (cols) {
        return cols
          .map(function (cell) {
            return '"' + String(cell).replace(/"/g, '""') + '"';
          })
          .join(',');
      })
      .join('\r\n');

    var blob = new Blob(['\uFEFF' + csvText], { type: 'text/csv;charset=utf-8;' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'aivibecoding-sheet-backup.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }

  function bindUi() {
    var form = document.getElementById('registerForm');
    var autoSyncChk = document.getElementById('autoSyncCheckbox');
    var urlInput = document.getElementById('sheetWebAppUrlInput');
    var saveUrlBtn = document.getElementById('saveWebAppUrlBtn');
    var testUrlBtn = document.getElementById('testWebAppUrlBtn');
    var syncNowBtn = document.getElementById('syncNowBtn');
    var exportCsvBtn = document.getElementById('exportCsvBtn');

    if (autoSyncChk) {
      autoSyncChk.checked = isAutoSyncEnabled();
      autoSyncChk.addEventListener('change', function () {
        setAutoSyncEnabled(autoSyncChk.checked);
      });
    }

    if (urlInput) {
      urlInput.value = getWebAppUrl();
    }

    if (saveUrlBtn && urlInput) {
      saveUrlBtn.addEventListener('click', function () {
        setWebAppUrl(urlInput.value);
        updateStatusUi();
        showFeedback(getDict().collect.urlSavedMsg, 'info');
        flushQueue();
      });
    }

    if (testUrlBtn && urlInput) {
      testUrlBtn.addEventListener('click', function () {
        var targetUrl = urlInput.value.trim() || getWebAppUrl();
        var c = getDict().collect;
        if (!targetUrl) {
          showFeedback(c.testFailMsg, 'info');
          return;
        }
        fetch(targetUrl)
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.ok) {
              setWebAppUrl(targetUrl);
              updateStatusUi();
              showFeedback(c.testSuccessMsg + ' ' + (data.sheetName || SHEET_ID), 'success');
            } else {
              showFeedback(c.testFailMsg, 'info');
            }
          })
          .catch(function () {
            showFeedback(c.testFailMsg, 'info');
          });
      });
    }

    if (syncNowBtn) {
      syncNowBtn.addEventListener('click', function () {
        flushQueue().then(function (res) {
          var c = getDict().collect;
          if (res && res.synced > 0) {
            showFeedback(c.savedRemoteMsg, 'success');
          } else {
            showFeedback(c.savedQueuedMsg, 'info');
          }
        });
      });
    }

    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', exportCsv);
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var meta = getContextMeta();
        var payload = {
          FullName: (document.getElementById('regName').value || '').trim(),
          Email: (document.getElementById('regEmail').value || '').trim(),
          ExperienceLevel: document.getElementById('regLevel').value,
          InterestTopic: document.getElementById('regTopic').value,
          GoalMessage: (document.getElementById('regGoal').value || '').trim(),
          Language: meta.language,
          Theme: meta.theme,
          Template: meta.template,
          SourcePage: window.location.href
        };

        enqueue('Registrations', payload, true).then(function (res) {
          var c = getDict().collect;
          form.reset();
          if (res && res.synced > 0) {
            showFeedback(c.savedRemoteMsg, 'success');
          } else {
            showFeedback(c.savedQueuedMsg, 'info');
          }
        });
      });
    }

    window.addEventListener('online', function () {
      flushQueue();
    });

    updateStatusUi();
    if (navigator.onLine && getWebAppUrl()) {
      flushQueue();
    }
  }

  window.VibeSheetsSync = {
    SHEET_ID: SHEET_ID,
    enqueue: enqueue,
    logChatbot: function (question, matchedTopic, answered) {
      var meta = getContextMeta();
      enqueue('ChatbotLogs', {
        Language: meta.language,
        Question: question,
        MatchedTopic: matchedTopic || 'out_of_scope',
        Answered: Boolean(answered),
        Template: meta.template
      });
    },
    logActivity: function (eventType, eventDetail) {
      var meta = getContextMeta();
      enqueue('ActivityLogs', {
        EventType: eventType,
        EventDetail: eventDetail,
        Language: meta.language,
        Theme: meta.theme,
        Template: meta.template,
        FontSize: meta.fontSize
      });
    },
    refreshLanguage: updateStatusUi,
    flushQueue: flushQueue
  };

  document.addEventListener('DOMContentLoaded', bindUi);
})();
