/* ==========================================================================
   AI Vibe Code — Application Controller
   Handles: Theme (Light/Dark), Language (TH/EN), Font Scaling (sm/md/lg/xl),
   Interactive Terminal, Syllabus Accordion, Prompt Lab, and FAQ Accordion.
   ========================================================================== */

(function () {
  'use strict';

  var FONT_LEVELS = ['sm', 'md', 'lg', 'xl'];
  var FONT_LABELS = { sm: '88%', md: '100%', lg: '113%', xl: '125%' };
  var TEMPLATES = ['academic', 'tech', 'bento'];

  var state = {
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    lang: document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th',
    fontSize: document.documentElement.getAttribute('data-font-size') || 'md',
    template: document.documentElement.getAttribute('data-template') || 'academic',
    showcaseTab: 'illustration',
    terminalTab: 'tab1',
    labScenarioIndex: 0,
    openModules: { 0: true },
    openFaq: { 0: true }
  };

  if (FONT_LEVELS.indexOf(state.fontSize) === -1) {
    state.fontSize = 'md';
  }
  if (TEMPLATES.indexOf(state.template) === -1) {
    state.template = 'academic';
  }

  function getDict() {
    var data = window.I18N_DATA || {};
    return data[state.lang] || data.th;
  }

  function resolvePath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function savePref(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  /* ========================================================================
     Theme (Light / Dark)
     ======================================================================== */
  var SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>' +
    '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>' +
    '<line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>' +
    '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  var MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    savePref('vibe_theme', state.theme);
    updateThemeButtons();
  }

  /* ========================================================================
     Website Template Switcher (Clean Academic / Modern Tech / Cyber Bento)
     ======================================================================== */
  function applyTemplate(tpl) {
    if (TEMPLATES.indexOf(tpl) === -1) tpl = 'academic';
    state.template = tpl;
    document.documentElement.setAttribute('data-template', tpl);
    savePref('vibe_template', tpl);
    document.querySelectorAll('[data-template-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-template-btn') === tpl;
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function applyShowcaseTab(tabName) {
    state.showcaseTab = tabName === 'terminal' ? 'terminal' : 'illustration';
    var illCard = document.getElementById('heroIllustrationCard');
    var termCard = document.getElementById('heroTerminalCard');
    if (illCard && termCard) {
      illCard.classList.toggle('is-hidden', state.showcaseTab !== 'illustration');
      termCard.classList.toggle('is-hidden', state.showcaseTab !== 'terminal');
    }
    document.querySelectorAll('[data-showcase-tab]').forEach(function (tab) {
      var active = tab.getAttribute('data-showcase-tab') === state.showcaseTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function updateThemeButtons() {
    var dict = getDict();
    var isDark = state.theme === 'dark';
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      var iconEl = btn.querySelector('.theme-icon');
      var labelEl = btn.querySelector('.theme-label');
      if (iconEl) iconEl.innerHTML = isDark ? MOON_SVG : SUN_SVG;
      if (labelEl) labelEl.textContent = isDark ? dict.controls.themeDarkText : dict.controls.themeLightText;
      btn.setAttribute('aria-label', isDark ? dict.controls.themeToLight : dict.controls.themeToDark);
      btn.setAttribute('title', isDark ? dict.controls.themeToLight : dict.controls.themeToDark);
      btn.setAttribute('aria-pressed', String(isDark));
    });
  }

  /* ========================================================================
     Font Size Scaling
     ======================================================================== */
  function applyFontSize(level) {
    if (FONT_LEVELS.indexOf(level) === -1) return;
    state.fontSize = level;
    document.documentElement.setAttribute('data-font-size', level);
    savePref('vibe_font_size', level);
    updateFontControls();
  }

  function stepFontSize(action) {
    if (action === 'reset') {
      applyFontSize('md');
      return;
    }
    var idx = FONT_LEVELS.indexOf(state.fontSize);
    if (action === 'decrease' && idx > 0) {
      applyFontSize(FONT_LEVELS[idx - 1]);
    } else if (action === 'increase' && idx < FONT_LEVELS.length - 1) {
      applyFontSize(FONT_LEVELS[idx + 1]);
    }
  }

  function updateFontControls() {
    var idx = FONT_LEVELS.indexOf(state.fontSize);
    document.querySelectorAll('[data-font-action="decrease"]').forEach(function (btn) {
      btn.disabled = idx <= 0;
    });
    document.querySelectorAll('[data-font-action="increase"]').forEach(function (btn) {
      btn.disabled = idx >= FONT_LEVELS.length - 1;
    });
    document.querySelectorAll('.font-scale-badge').forEach(function (badge) {
      badge.textContent = FONT_LABELS[state.fontSize] || '100%';
    });
  }

  /* ========================================================================
     Language (TH / EN) & Dynamic Section Rendering
     ======================================================================== */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'th';
    document.documentElement.setAttribute('lang', state.lang);
    savePref('vibe_lang', state.lang);

    var dict = getDict();
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === state.lang;
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = resolvePath(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = resolvePath(dict, el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var val = resolvePath(dict, el.getAttribute('data-i18n-title'));
      if (typeof val === 'string') {
        el.setAttribute('title', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = resolvePath(dict, el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') {
        el.setAttribute('alt', val);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = resolvePath(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    updateThemeButtons();
    renderTerminal();
    renderSyllabus();
    renderLab();
    renderTools();
    renderProjects();
    renderFaq();
    if (window.VibeChatbot && typeof window.VibeChatbot.refreshLanguage === 'function') {
      window.VibeChatbot.refreshLanguage();
    }
    if (window.VibeQuiz && typeof window.VibeQuiz.refreshLanguage === 'function') {
      window.VibeQuiz.refreshLanguage();
    }
    if (window.VibeSheetsSync && typeof window.VibeSheetsSync.refreshLanguage === 'function') {
      window.VibeSheetsSync.refreshLanguage();
    }
  }

  function renderTerminal() {
    var dict = getDict();
    var body = document.getElementById('terminalBody');
    if (!body) return;

    document.querySelectorAll('[data-terminal-tab]').forEach(function (tab) {
      var isActive = tab.getAttribute('data-terminal-tab') === state.terminalTab;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    var lines = dict.terminal[state.terminalTab] || [];
    body.innerHTML = '';
    lines.forEach(function (item) {
      var div = document.createElement('div');
      div.className = 'terminal-line';
      if (item.type === 'comment') div.classList.add('t-comment');
      if (item.type === 'prompt') div.classList.add('t-prompt');
      if (item.type === 'success') div.classList.add('t-success');
      div.textContent = item.text;
      body.appendChild(div);
    });
  }

  function createChevronIcon() {
    var chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    chevron.setAttribute('viewBox', '0 0 24 24');
    chevron.setAttribute('fill', 'none');
    chevron.setAttribute('stroke', 'currentColor');
    chevron.setAttribute('stroke-width', '2.2');
    chevron.setAttribute('stroke-linecap', 'round');
    chevron.setAttribute('stroke-linejoin', 'round');
    chevron.setAttribute('aria-hidden', 'true');
    chevron.setAttribute('class', 'accordion-chevron');
    var poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '6 9 12 15 18 9');
    chevron.appendChild(poly);
    return chevron;
  }

  function renderSyllabus() {
    var dict = getDict();
    var container = document.getElementById('syllabusList');
    if (!container) return;

    container.innerHTML = '';
    dict.modules.forEach(function (mod, idx) {
      var isOpen = Boolean(state.openModules[idx]);
      var item = document.createElement('article');
      item.className = 'accordion-item' + (isOpen ? ' is-open' : '');

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'accordion-trigger';
      trigger.setAttribute('aria-expanded', String(isOpen));

      var head = document.createElement('span');
      head.className = 'accordion-head';

      var tag = document.createElement('span');
      tag.className = 'module-tag';
      tag.textContent = mod.tag;

      var title = document.createElement('span');
      title.className = 'module-title';
      title.textContent = mod.title;

      head.appendChild(tag);
      head.appendChild(title);

      trigger.appendChild(head);
      trigger.appendChild(createChevronIcon());

      var panel = document.createElement('div');
      panel.className = 'accordion-panel';

      var summary = document.createElement('p');
      summary.className = 'module-summary';
      summary.textContent = mod.summary;

      var ul = document.createElement('ul');
      ul.className = 'module-topics';
      mod.topics.forEach(function (t) {
        var li = document.createElement('li');
        li.textContent = t;
        ul.appendChild(li);
      });

      var lab = document.createElement('div');
      lab.className = 'module-lab';
      lab.textContent = dict.syllabus.labPrefix + ' ' + mod.lab;

      panel.appendChild(summary);
      panel.appendChild(ul);
      panel.appendChild(lab);

      trigger.addEventListener('click', function () {
        state.openModules[idx] = !state.openModules[idx];
        renderSyllabus();
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      container.appendChild(item);
    });
  }

  function renderLab() {
    var dict = getDict();
    var tabsEl = document.getElementById('labTabs');
    var weakPromptEl = document.getElementById('labWeakPrompt');
    var weakNoteEl = document.getElementById('labWeakNote');
    var strongPromptEl = document.getElementById('labStrongPrompt');
    var strongNoteEl = document.getElementById('labStrongNote');
    var outputEl = document.getElementById('labOutput');
    if (!tabsEl || !weakPromptEl || !outputEl) return;

    var scenarios = dict.lab.scenarios;
    if (state.labScenarioIndex >= scenarios.length) {
      state.labScenarioIndex = 0;
    }

    tabsEl.innerHTML = '';
    scenarios.forEach(function (sc, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lab-tab' + (idx === state.labScenarioIndex ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === state.labScenarioIndex));
      btn.textContent = sc.label;
      btn.addEventListener('click', function () {
        state.labScenarioIndex = idx;
        renderLab();
      });
      tabsEl.appendChild(btn);
    });

    var current = scenarios[state.labScenarioIndex];
    weakPromptEl.textContent = current.weakPrompt;
    weakNoteEl.textContent = current.weakNote;
    strongPromptEl.textContent = current.strongPrompt;
    strongNoteEl.textContent = current.strongNote;
    outputEl.textContent = current.output;
  }

  function renderTools() {
    var dict = getDict();
    var grid = document.getElementById('toolsGrid');
    if (!grid) return;

    grid.innerHTML = '';
    dict.tools.items.forEach(function (tool) {
      var card = document.createElement('article');
      card.className = 'card';

      var title = document.createElement('h3');
      title.className = 'card-title';
      title.textContent = tool.name;

      var text = document.createElement('p');
      text.className = 'card-text';
      text.textContent = tool.desc;

      var badge = document.createElement('span');
      badge.className = 'tool-badge';
      badge.textContent = tool.badge;

      card.appendChild(title);
      card.appendChild(text);
      card.appendChild(badge);
      grid.appendChild(card);
    });
  }

  function renderProjects() {
    var dict = getDict();
    var grid = document.getElementById('projectsGrid');
    var grading = document.getElementById('gradingList');
    if (grid) {
      grid.innerHTML = '';
      dict.projects.items.forEach(function (proj) {
        var card = document.createElement('article');
        card.className = 'card';

        var title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = proj.title;

        var desc = document.createElement('p');
        desc.className = 'card-text';
        desc.textContent = proj.desc;

        var stack = document.createElement('div');
        stack.className = 'project-stack';
        proj.tags.forEach(function (tagText) {
          var chip = document.createElement('span');
          chip.className = 'stack-chip';
          chip.textContent = tagText;
          stack.appendChild(chip);
        });

        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(stack);
        grid.appendChild(card);
      });
    }

    if (grading) {
      grading.innerHTML = '';
      dict.projects.grading.forEach(function (g) {
        var wrap = document.createElement('div');

        var head = document.createElement('div');
        head.className = 'grading-row-head';

        var label = document.createElement('span');
        label.textContent = g.label;

        var pct = document.createElement('span');
        pct.textContent = g.percent + '%';

        head.appendChild(label);
        head.appendChild(pct);

        var track = document.createElement('div');
        track.className = 'progress-track';
        var fill = document.createElement('div');
        fill.className = 'progress-fill';
        fill.style.width = g.percent + '%';
        track.appendChild(fill);

        wrap.appendChild(head);
        wrap.appendChild(track);
        grading.appendChild(wrap);
      });
    }
  }

  function renderFaq() {
    var dict = getDict();
    var container = document.getElementById('faqList');
    if (!container) return;

    container.innerHTML = '';
    dict.faq.items.forEach(function (faqItem, idx) {
      var isOpen = Boolean(state.openFaq[idx]);
      var item = document.createElement('article');
      item.className = 'accordion-item' + (isOpen ? ' is-open' : '');

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'accordion-trigger';
      trigger.setAttribute('aria-expanded', String(isOpen));

      var title = document.createElement('span');
      title.className = 'module-title';
      title.textContent = faqItem.q;

      trigger.appendChild(title);
      trigger.appendChild(createChevronIcon());

      var panel = document.createElement('div');
      panel.className = 'accordion-panel';

      var answer = document.createElement('p');
      answer.className = 'module-summary';
      answer.style.marginBottom = '0';
      answer.textContent = faqItem.a;
      panel.appendChild(answer);

      trigger.addEventListener('click', function () {
        state.openFaq[idx] = !state.openFaq[idx];
        renderFaq();
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      container.appendChild(item);
    });
  }

  /* ========================================================================
     Event Wiring & Initialization
     ======================================================================== */
  function bindEvents() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    document.querySelectorAll('[data-font-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stepFontSize(btn.getAttribute('data-font-action'));
      });
    });

    document.querySelectorAll('[data-terminal-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.terminalTab = tab.getAttribute('data-terminal-tab');
        renderTerminal();
      });
    });

    document.querySelectorAll('[data-template-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tpl = btn.getAttribute('data-template-btn');
        applyTemplate(tpl);
        if (window.VibeSheetsSync && typeof window.VibeSheetsSync.logActivity === 'function') {
          window.VibeSheetsSync.logActivity('template_switch', tpl);
        }
      });
    });

    document.querySelectorAll('[data-showcase-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        applyShowcaseTab(tab.getAttribute('data-showcase-tab'));
      });
    });

    var expandAllBtn = document.getElementById('expandAllBtn');
    var collapseAllBtn = document.getElementById('collapseAllBtn');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', function () {
        var count = getDict().modules.length;
        for (var i = 0; i < count; i++) state.openModules[i] = true;
        renderSyllabus();
      });
    }
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', function () {
        state.openModules = {};
        renderSyllabus();
      });
    }

    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', function () {
        var open = mobileDrawer.classList.toggle('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
      });
      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileDrawer.classList.remove('is-open');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    applyTemplate(state.template);
    applyTheme(state.theme);
    applyFontSize(state.fontSize);
    applyShowcaseTab(state.showcaseTab);
    applyLanguage(state.lang);
  });
})();
