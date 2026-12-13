/* ==========================================================================
   AI Vibe Code — Offline Website-Only Q&A Chatbot
   Answers strictly from window.I18N_DATA (no external API / network calls).
   ========================================================================== */

(function () {
  'use strict';

  var messages = [];
  var isOpen = false;

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th';
  }

  function getDict(lang) {
    var data = window.I18N_DATA || {};
    return data[lang || getLang()] || data.th;
  }

  function containsKeyword(text, kw) {
    if (/^[a-z0-9-]+$/i.test(kw) && kw.length <= 4) {
      var re = new RegExp('(?:^|[^a-z0-9])' + kw + '(?:$|[^a-z0-9])', 'i');
      return re.test(text);
    }
    return text.indexOf(kw) !== -1;
  }

  function scoreKeywords(text, keywords) {
    var score = 0;
    for (var i = 0; i < keywords.length; i++) {
      if (containsKeyword(text, keywords[i])) {
        score += keywords[i].length >= 5 ? 2 : 1;
      }
    }
    return score;
  }

  function formatModuleAnswer(dict, modIndex) {
    var mod = dict.modules && dict.modules[modIndex];
    if (!mod) return null;
    var lines = [mod.tag + ': ' + mod.title, mod.summary, ''];
    mod.topics.forEach(function (t) {
      lines.push('• ' + t);
    });
    lines.push('');
    lines.push(dict.syllabus.labPrefix + ' ' + mod.lab);
    return { text: lines.join('\n'), href: '#syllabus' };
  }

  function buildAnswer(rawQuery) {
    var lang = getLang();
    var dict = getDict(lang);
    var q = (rawQuery || '').trim().toLowerCase();

    if (!q) {
      return { text: dict.chatbot.welcome, href: null };
    }

    // 1. Check specific Module 1-6 request first
    var modMatch = q.match(/(?:module|mod|บทที่|โมดูล|สัปดาห์ที่|สัปดาห์|week)\s*0?([1-6])(?:\b|$)/i);
    if (modMatch) {
      var idx = parseInt(modMatch[1], 10) - 1;
      var modAns = formatModuleAnswer(dict, idx);
      if (modAns) {
        modAns.topicId = 'module_' + (idx + 1);
        modAns.answered = true;
        return modAns;
      }
    }

    // 2. Score website-only topic intents
    var intents = [
      {
        id: 'prereq',
        keywords: [
          'ไม่เคยเขียน', 'เขียนโค้ดเป็น', 'พื้นฐาน', 'มือใหม่', 'เริ่มจากศูนย์',
          'ต้องเป็น', 'ไม่มีประสบการณ์', 'prior coding', 'prerequisite', 'experience',
          'beginner', 'no coding'
        ],
        respond: function () {
          var item = dict.faq.items[0];
          return { text: item.q + '\n' + item.a, href: '#faq' };
        }
      },
      {
        id: 'cost',
        keywords: [
          'เสียเงิน', 'ค่าใช้จ่าย', 'ราคา', 'จ่ายเงิน', 'ฟรี', 'รายเดือน', 'แพ็กเกจ',
          'pay', 'cost', 'free', 'subscription', 'price', 'paid', 'money'
        ],
        respond: function () {
          var item = dict.faq.items[1];
          return { text: item.q + '\n' + item.a, href: '#faq' };
        }
      },
      {
        id: 'debug',
        keywords: [
          'บั๊ก', 'แก้บั๊ก', 'ผิดพลาด', 'โค้ดผิด', 'รันไม่ได้', 'พัง', 'devtools',
          'bug', 'bugs', 'error', 'debug', 'debugging', 'broken', 'fix'
        ],
        respond: function () {
          var item = dict.faq.items[2];
          var mod4 = dict.modules[3];
          return {
            text: item.q + '\n' + item.a + '\n\n(' + mod4.tag + ': ' + mod4.title + ')',
            href: '#faq'
          };
        }
      },
      {
        id: 'quiz',
        keywords: [
          'แบบทดสอบ', 'ข้อสอบ', 'ทำข้อสอบ', 'สอบ', '10 ข้อ', 'รายงานคะแนน',
          'รายงานผล', 'เฉลย', 'quiz', 'test', 'exam', '10 questions', 'score report'
        ],
        respond: function () {
          var qz = dict.quiz;
          return {
            text:
              qz.title + '\n' + qz.desc + '\n\n' +
              (lang === 'th'
                ? 'เกณฑ์ประเมิน: 80% ขึ้นไป = ดีเยี่ยม, 60% ขึ้นไป = ผ่านเกณฑ์ พร้อมรายงานผลรายข้อและคำอธิบายเฉลยครบทั้ง 10 ข้อ'
                : 'Passing criteria: 80%+ = Excellent, 60%+ = Passed, with per-item breakdown and explanations for all 10 questions.'),
            href: '#quiz'
          };
        }
      },
      {
        id: 'grading',
        keywords: [
          'คะแนน', 'สัดส่วน', 'วัดผล', 'ประเมิน', 'เกรด', 'โปรเจกต์', 'โครงงาน',
          'ผลงาน', 'ชิ้นงาน', 'พอร์ต', 'capstone', 'project', 'projects',
          'grade', 'grading', 'assessment', 'score', 'percent', '100%'
        ],
        respond: function () {
          var lines = [dict.projects.gradingTitle];
          dict.projects.grading.forEach(function (g) {
            lines.push('• ' + g.label + ': ' + g.percent + '%');
          });
          lines.push('');
          lines.push(dict.projects.title + ':');
          dict.projects.items.forEach(function (p) {
            lines.push('• ' + p.title + ' — ' + p.desc);
          });
          return { text: lines.join('\n'), href: '#projects' };
        }
      },
      {
        id: 'tools',
        keywords: [
          'เครื่องมือ', 'โปรแกรม', 'ซอฟต์แวร์', 'cursor', 'windsurf', 'antigravity',
          'copilot', 'gemini', 'claude', 'gpt', 'vercel', 'github', 'git',
          'html', 'css', 'javascript', 'tool', 'tools', 'stack', 'tech stack', 'editor', 'llm'
        ],
        respond: function () {
          var lines = [dict.tools.title + ' — ' + dict.tools.desc, ''];
          dict.tools.items.forEach(function (t) {
            lines.push('• ' + t.name + ' (' + t.badge + '): ' + t.desc);
          });
          return { text: lines.join('\n'), href: '#tools' };
        }
      },
      {
        id: 'lab',
        keywords: [
          'prompt lab', 'prompt', 'พรอมต์', 'สั่งงาน', 'เปรียบเทียบ', 'คลุมเครือ',
          'ตัวอย่างคำสั่ง', 'vague', 'structured', 'lab', 'playground'
        ],
        respond: function () {
          var lines = [dict.lab.title + ': ' + dict.lab.desc, ''];
          dict.lab.scenarios.forEach(function (sc, i) {
            lines.push((i + 1) + '. ' + sc.label + ' — ' + sc.strongNote);
          });
          return { text: lines.join('\n'), href: '#prompt-lab' };
        }
      },
      {
        id: 'syllabus',
        keywords: [
          'บทเรียน', 'เนื้อหา', 'หลักสูตร', 'แผนการเรียน', 'เรียนอะไร', 'มีกี่บท',
          'โมดูล', 'สัปดาห์', 'syllabus', 'curriculum', 'module', 'modules',
          'topics', 'cover', 'learn', 'roadmap'
        ],
        respond: function () {
          var lines = [
            dict.syllabus.title + ' (' + dict.hero.metaDurationValue + ' • ' + dict.hero.metaFormatValue + ')',
            ''
          ];
          dict.modules.forEach(function (m) {
            lines.push('• ' + m.tag + ': ' + m.title);
          });
          lines.push('');
          lines.push(lang === 'th'
            ? 'พิมพ์ "บทที่ 1" ถึง "บทที่ 6" เพื่อดูรายละเอียดหัวข้อและปฏิบัติการของแต่ละบทได้ครับ'
            : 'Type "Module 1" through "Module 6" to see detailed topics and labs.');
          return { text: lines.join('\n'), href: '#syllabus' };
        }
      },
      {
        id: 'duration',
        keywords: [
          'ระยะเวลา', 'กี่ชั่วโมง', 'กี่สัปดาห์', 'นานไหม', 'ระดับ', 'รูปแบบ',
          'duration', 'hours', 'weeks', 'level', 'format', 'long'
        ],
        respond: function () {
          var h = dict.hero;
          return {
            text:
              h.metaDurationLabel + ': ' + h.metaDurationValue + '\n' +
              h.metaLevelLabel + ': ' + h.metaLevelValue + '\n' +
              h.metaFormatLabel + ': ' + h.metaFormatValue,
            href: '#overview'
          };
        }
      },
      {
        id: 'controls',
        keywords: [
          'ธีม', 'กลางวัน', 'กลางคืน', 'โหมดมืด', 'โหมดสว่าง', 'ภาษา', 'ตัวอักษร',
          'ฟอนต์', 'ขนาด', 'เทมเพลต', 'แบบเว็บ', 'template', 'academic', 'bento',
          'theme', 'dark', 'light', 'language', 'font', 'size', 'localstorage'
        ],
        respond: function () {
          var faq4 = dict.faq.items[3];
          if (lang === 'th') {
            return {
              text:
                'ฟังก์ชันปรับแต่งบนเว็บไซต์นี้ (บันทึกค่าอัตโนมัติใน localStorage):\n' +
                '• โหมดกลางวัน / กลางคืน: สลับที่มุมขวาบน\n' +
                '• สลับภาษา ไทย / อังกฤษ: กดปุ่ม TH | EN\n' +
                '• ปรับขนาดตัวอักษร: กด A- / 100% / A+ (88%–125%)\n' +
                '• เลือก Template: Clean Academic, Modern Tech, หรือ Cyber Bento\n\n' +
                faq4.a,
              href: '#top'
            };
          }
          return {
            text:
              'Built-in website controls (saved in localStorage):\n' +
              '• Light / Dark Mode toggle in the header\n' +
              '• TH | EN instant language switcher\n' +
              '• Font Size scaling: A- / 100% / A+ (88%–125%)\n' +
              '• Template Bar: Clean Academic, Modern Tech, or Cyber Bento\n\n' +
              faq4.a,
            href: '#top'
          };
        }
      },
      {
        id: 'overview',
        keywords: [
          'คืออะไร', 'ภาพรวม', 'เกี่ยวกับ', 'vibe coding', 'vibe code', 'vibe',
          'human-in-the-loop', 'workflow', 'ขั้นตอน', 'ต่างจาก', 'copy-paste',
          'overview', 'about', 'what is', 'verify', 'ship', 'blueprint'
        ],
        respond: function () {
          var o = dict.overview;
          return {
            text:
              o.title + '\n' + o.desc + '\n\n' +
              o.workflowTitle + ':\n' +
              '• ' + o.workflowPoint1 + '\n' +
              '• ' + o.workflowPoint2 + '\n' +
              '• ' + o.workflowPoint3,
            href: '#overview'
          };
        }
      }
    ];

    var bestIntent = null;
    var bestScore = 0;

    for (var i = 0; i < intents.length; i++) {
      var s = scoreKeywords(q, intents[i].keywords);
      if (s > bestScore) {
        bestScore = s;
        bestIntent = intents[i];
      }
    }

    if (bestIntent && bestScore > 0) {
      var matched = bestIntent.respond();
      matched.topicId = bestIntent.id;
      matched.answered = true;
      return matched;
    }

    // 3. Greeting check only when no topic matched
    var greetingKeywords = ['สวัสดี', 'หวัดดี', 'ดีครับ', 'ดีค่ะ', 'hello', 'hi', 'hey', 'ช่วย', 'help'];
    if (scoreKeywords(q, greetingKeywords) > 0) {
      return { text: dict.chatbot.welcome, href: null, topicId: 'greeting', answered: true };
    }

    // 4. Strict out-of-scope fallback (website-only policy)
    return { text: dict.chatbot.outOfScope, href: null, topicId: 'out_of_scope', answered: false };
  }

  function renderMessages() {
    var listEl = document.getElementById('chatbotMessages');
    if (!listEl) return;
    var dict = getDict();

    listEl.innerHTML = '';
    messages.forEach(function (msg) {
      var bubble = document.createElement('div');
      bubble.className = 'chat-msg ' + (msg.role === 'user' ? 'chat-msg--user' : 'chat-msg--bot');
      bubble.textContent = msg.text;

      if (msg.role === 'bot' && msg.href) {
        var link = document.createElement('a');
        link.className = 'chat-msg-link';
        link.href = msg.href;
        link.textContent = dict.chatbot.jumpLabel;
        bubble.appendChild(document.createElement('br'));
        bubble.appendChild(link);
      }

      listEl.appendChild(bubble);
    });

    listEl.scrollTop = listEl.scrollHeight;
  }

  function renderChips() {
    var chipsEl = document.getElementById('chatbotChips');
    if (!chipsEl) return;
    var dict = getDict();

    chipsEl.innerHTML = '';
    dict.chatbot.quickQuestions.forEach(function (qText) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-chip';
      btn.textContent = qText;
      btn.addEventListener('click', function () {
        handleUserQuery(qText);
      });
      chipsEl.appendChild(btn);
    });
  }

  function syncUiText() {
    var dict = getDict();
    var c = dict.chatbot;
    var fab = document.getElementById('chatbotFab');
    var fabText = document.getElementById('chatbotFabText');
    var title = document.getElementById('chatbotTitle');
    var status = document.getElementById('chatbotStatusText');
    var clearBtn = document.getElementById('chatbotClearBtn');
    var closeBtn = document.getElementById('chatbotCloseBtn');
    var input = document.getElementById('chatbotInput');
    var sendBtn = document.getElementById('chatbotSendBtn');

    if (fab) fab.setAttribute('aria-label', c.fabAria);
    if (fabText) fabText.textContent = c.fabLabel;
    if (title) title.textContent = c.title;
    if (status) status.textContent = c.status;
    if (clearBtn) {
      clearBtn.setAttribute('aria-label', c.clearLabel);
      clearBtn.setAttribute('title', c.clearLabel);
    }
    if (closeBtn) {
      closeBtn.setAttribute('aria-label', c.closeLabel);
      closeBtn.setAttribute('title', c.closeLabel);
    }
    if (input) input.setAttribute('placeholder', c.placeholder);
    if (sendBtn) sendBtn.textContent = c.sendLabel;

    renderChips();
    renderMessages();
  }

  function resetChat() {
    var dict = getDict();
    messages = [{ role: 'bot', text: dict.chatbot.welcome, href: null, isWelcome: true }];
    renderMessages();
  }

  function handleUserQuery(queryText) {
    var trimmed = (queryText || '').trim();
    if (!trimmed) return;

    messages.push({ role: 'user', text: trimmed });
    var reply = buildAnswer(trimmed);
    messages.push({ role: 'bot', text: reply.text, href: reply.href });
    renderMessages();

    if (window.VibeSheetsSync && typeof window.VibeSheetsSync.logChatbot === 'function') {
      window.VibeSheetsSync.logChatbot(trimmed, reply.topicId, reply.answered);
    }
  }

  function setOpen(open) {
    isOpen = Boolean(open);
    var panel = document.getElementById('chatbotPanel');
    var fab = document.getElementById('chatbotFab');
    if (panel) panel.classList.toggle('is-hidden', !isOpen);
    if (fab) fab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      var input = document.getElementById('chatbotInput');
      if (input) input.focus();
    }
  }

  function init() {
    var fab = document.getElementById('chatbotFab');
    var closeBtn = document.getElementById('chatbotCloseBtn');
    var clearBtn = document.getElementById('chatbotClearBtn');
    var form = document.getElementById('chatbotForm');
    var input = document.getElementById('chatbotInput');

    if (!fab || !form || !input) return;

    resetChat();
    syncUiText();

    fab.addEventListener('click', function () {
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        resetChat();
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value;
      input.value = '';
      handleUserQuery(val);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) {
        setOpen(false);
      }
    });
  }

  window.VibeChatbot = {
    refreshLanguage: function () {
      if (messages.length === 1 && messages[0].isWelcome) {
        messages[0].text = getDict().chatbot.welcome;
      }
      syncUiText();
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})();
