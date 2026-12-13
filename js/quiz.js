/* ==========================================================================
   AI Vibe Code — 10-Question Learner Quiz & Overall / Per-Item Score Report
   Integrates with: window.I18N_DATA (TH/EN) and window.VibeSheetsSync
   ========================================================================== */

(function () {
  'use strict';

  var OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  var quizState = {
    answers: {},
    unansweredSet: {},
    lastSubmission: null
  };

  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th';
  }

  function getDict() {
    var data = window.I18N_DATA || {};
    return data[getLang()] || data.th;
  }

  function updateProgress() {
    var dict = getDict();
    var qData = dict.quiz;
    var total = qData.questions.length;
    var answeredCount = 0;

    for (var i = 0; i < total; i++) {
      if (quizState.answers[i] !== undefined) {
        answeredCount++;
      }
    }

    var textEl = document.getElementById('quizProgressText');
    var pctEl = document.getElementById('quizProgressPct');
    var fillEl = document.getElementById('quizProgressFill');

    var pct = Math.round((answeredCount / total) * 100);
    if (textEl) {
      textEl.textContent =
        qData.answeredLabel + ' ' + answeredCount + ' / ' + total + ' ' + qData.ofTenSuffix;
    }
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';
  }

  function renderQuestions() {
    var dict = getDict();
    var qData = dict.quiz;
    var container = document.getElementById('quizQuestionsList');
    if (!container) return;

    container.innerHTML = '';

    qData.questions.forEach(function (item, qIdx) {
      var isMissing = Boolean(quizState.unansweredSet[qIdx]);
      var card = document.createElement('article');
      card.className = 'quiz-card' + (isMissing ? ' is-unanswered' : '');
      card.id = 'quizCard_' + qIdx;

      var head = document.createElement('div');
      head.className = 'quiz-q-head';

      var num = document.createElement('span');
      num.className = 'quiz-q-num';
      num.textContent = qData.questionPrefix + ' ' + (qIdx + 1) + ' / ' + qData.questions.length;

      var topic = document.createElement('span');
      topic.className = 'quiz-q-topic';
      topic.textContent = item.topic;

      head.appendChild(num);
      head.appendChild(topic);

      var qText = document.createElement('h4');
      qText.className = 'quiz-q-text';
      qText.textContent = item.q;

      var optsWrap = document.createElement('div');
      optsWrap.className = 'quiz-options';

      item.options.forEach(function (optText, optIdx) {
        var isSelected = quizState.answers[qIdx] === optIdx;
        var label = document.createElement('label');
        label.className = 'quiz-option' + (isSelected ? ' is-selected' : '');

        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'quiz_q_' + qIdx;
        radio.value = String(optIdx);
        radio.checked = isSelected;

        radio.addEventListener('change', function () {
          quizState.answers[qIdx] = optIdx;
          delete quizState.unansweredSet[qIdx];
          card.classList.remove('is-unanswered');

          optsWrap.querySelectorAll('.quiz-option').forEach(function (lbl, idx) {
            lbl.classList.toggle('is-selected', idx === optIdx);
          });

          hideError();
          updateProgress();
        });

        var span = document.createElement('span');
        span.textContent = OPTION_LETTERS[optIdx] + '. ' + optText;

        label.appendChild(radio);
        label.appendChild(span);
        optsWrap.appendChild(label);
      });

      card.appendChild(head);
      card.appendChild(qText);
      card.appendChild(optsWrap);
      container.appendChild(card);
    });

    updateProgress();
  }

  function showError(msg) {
    var errEl = document.getElementById('quizErrorMsg');
    if (!errEl) return;
    errEl.textContent = msg;
    errEl.classList.remove('is-hidden');
  }

  function hideError() {
    var errEl = document.getElementById('quizErrorMsg');
    if (!errEl) return;
    errEl.classList.add('is-hidden');
  }

  function renderReport() {
    var reportSection = document.getElementById('quizReportSection');
    if (!reportSection || !quizState.lastSubmission) return;

    var dict = getDict();
    var qData = dict.quiz;
    var sub = quizState.lastSubmission;
    var questions = qData.questions;
    var total = questions.length;
    var correctCount = 0;

    for (var i = 0; i < total; i++) {
      if (sub.answers[i] === questions[i].correct) {
        correctCount++;
      }
    }

    var wrongCount = total - correctCount;
    var pct = Math.round((correctCount / total) * 100);

    var statusText = qData.statusReview;
    var recText = qData.recReview;
    if (pct >= 80) {
      statusText = qData.statusExcellent;
      recText = qData.recExcellent;
    } else if (pct >= 60) {
      statusText = qData.statusPass;
      recText = qData.recPass;
    }

    var metaEl = document.getElementById('reportLearnerMeta');
    if (metaEl) {
      metaEl.innerHTML = '';
      var fields = [
        [qData.learnerLabel, sub.learner.fullName],
        [qData.idLabel, sub.learner.studentId || '-'],
        ['Email:', sub.learner.email],
        [qData.submittedAtLabel, sub.submittedDisplay]
      ];
      fields.forEach(function (pair) {
        var span = document.createElement('span');
        var strong = document.createElement('strong');
        strong.textContent = pair[0] + ' ';
        span.appendChild(strong);
        span.appendChild(document.createTextNode(pair[1]));
        metaEl.appendChild(span);
      });
    }

    var scoreEl = document.getElementById('reportScoreVal');
    var pctEl = document.getElementById('reportPctVal');
    var statusEl = document.getElementById('reportStatusVal');
    var ratioEl = document.getElementById('reportRatioVal');
    var barFill = document.getElementById('reportOverallFill');
    var recEl = document.getElementById('reportRecommendation');

    if (scoreEl) scoreEl.textContent = correctCount + ' / ' + total;
    if (pctEl) pctEl.textContent = pct + '%';
    if (statusEl) statusEl.textContent = statusText;
    if (ratioEl) ratioEl.textContent = '✓ ' + correctCount + '  /  ✕ ' + wrongCount;
    if (barFill) barFill.style.width = pct + '%';
    if (recEl) recEl.textContent = qData.recommendationPrefix + ' ' + recText;

    var listEl = document.getElementById('reportItemsList');
    if (listEl) {
      listEl.innerHTML = '';
      questions.forEach(function (item, idx) {
        var chosenIdx = sub.answers[idx];
        var isRight = chosenIdx === item.correct;

        var card = document.createElement('article');
        card.className = 'report-item-card ' + (isRight ? 'is-correct' : 'is-wrong');

        var head = document.createElement('div');
        head.className = 'report-item-head';

        var titleWrap = document.createElement('div');
        titleWrap.style.display = 'flex';
        titleWrap.style.flexWrap = 'wrap';
        titleWrap.style.gap = '0.5rem';
        titleWrap.style.alignItems = 'center';

        var numTag = document.createElement('span');
        numTag.className = 'quiz-q-num';
        numTag.textContent = qData.questionPrefix + ' ' + (idx + 1);

        var topicTag = document.createElement('span');
        topicTag.className = 'quiz-q-topic';
        topicTag.textContent = item.topic;

        titleWrap.appendChild(numTag);
        titleWrap.appendChild(topicTag);

        var badge = document.createElement('span');
        badge.className = 'report-badge ' + (isRight ? 'report-badge--correct' : 'report-badge--wrong');
        badge.textContent = isRight ? qData.badgeCorrect : qData.badgeWrong;

        head.appendChild(titleWrap);
        head.appendChild(badge);

        var qP = document.createElement('p');
        qP.className = 'quiz-q-text';
        qP.style.marginBottom = '0.35rem';
        qP.textContent = item.q;

        var yourP = document.createElement('p');
        yourP.className = 'report-item-detail';
        var yourStrong = document.createElement('strong');
        yourStrong.textContent = qData.yourAnswerLabel + ' ';
        yourP.appendChild(yourStrong);
        yourP.appendChild(
          document.createTextNode(OPTION_LETTERS[chosenIdx] + '. ' + item.options[chosenIdx])
        );

        card.appendChild(head);
        card.appendChild(qP);
        card.appendChild(yourP);

        if (!isRight) {
          var corrP = document.createElement('p');
          corrP.className = 'report-item-detail';
          var corrStrong = document.createElement('strong');
          corrStrong.textContent = qData.correctAnswerLabel + ' ';
          corrP.appendChild(corrStrong);
          corrP.appendChild(
            document.createTextNode(OPTION_LETTERS[item.correct] + '. ' + item.options[item.correct])
          );
          card.appendChild(corrP);
        }

        var expBox = document.createElement('p');
        expBox.className = 'report-item-explain';
        var expStrong = document.createElement('strong');
        expStrong.textContent = qData.explanationLabel + ' ';
        expBox.appendChild(expStrong);
        expBox.appendChild(document.createTextNode(item.explain));
        card.appendChild(expBox);

        listEl.appendChild(card);
      });
    }

    reportSection.classList.remove('is-hidden');
  }

  function handleSubmit(e) {
    e.preventDefault();
    var dict = getDict();
    var qData = dict.quiz;

    var nameEl = document.getElementById('quizName');
    var idEl = document.getElementById('quizStudentId');
    var emailEl = document.getElementById('quizEmail');
    var levelEl = document.getElementById('quizLevel');

    var fullName = nameEl ? nameEl.value.trim() : '';
    var studentId = idEl ? idEl.value.trim() : '';
    var email = emailEl ? emailEl.value.trim() : '';
    var expLevel = levelEl ? levelEl.value : 'Beginner';

    if (!fullName || !email) {
      showError(qData.missingInfoMsg);
      if (!fullName && nameEl) nameEl.focus();
      else if (emailEl) emailEl.focus();
      return;
    }

    var missingNums = [];
    quizState.unansweredSet = {};
    for (var i = 0; i < qData.questions.length; i++) {
      if (quizState.answers[i] === undefined) {
        missingNums.push(i + 1);
        quizState.unansweredSet[i] = true;
      }
    }

    if (missingNums.length > 0) {
      renderQuestions();
      showError(qData.incompletePrefix + ' ' + missingNums.join(', ') + ')');
      var firstCard = document.getElementById('quizCard_' + (missingNums[0] - 1));
      if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    hideError();

    var answersCopy = {};
    var correctCount = 0;
    var breakdownParts = [];

    qData.questions.forEach(function (item, idx) {
      var chosen = quizState.answers[idx];
      answersCopy[idx] = chosen;
      var ok = chosen === item.correct;
      if (ok) correctCount++;
      breakdownParts.push(
        'Q' + (idx + 1) + ':' + (ok ? '✓' : '✕') + '(' + OPTION_LETTERS[chosen] +
        (ok ? '' : '->' + OPTION_LETTERS[item.correct]) + ')'
      );
    });

    var total = qData.questions.length;
    var pct = Math.round((correctCount / total) * 100);
    var now = new Date();

    quizState.lastSubmission = {
      learner: {
        fullName: fullName,
        studentId: studentId,
        email: email,
        experienceLevel: expLevel
      },
      answers: answersCopy,
      submittedDisplay: now.toLocaleString()
    };

    renderReport();

    var reportSection = document.getElementById('quizReportSection');
    if (reportSection) {
      reportSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (window.VibeSheetsSync && typeof window.VibeSheetsSync.enqueue === 'function') {
      var doc = document.documentElement;
      window.VibeSheetsSync.enqueue(
        'QuizResults',
        {
          FullName: fullName,
          StudentId: studentId || '-',
          Email: email,
          ExperienceLevel: expLevel,
          Score: correctCount,
          TotalQuestions: total,
          Percentage: pct + '%',
          Passed: pct >= 60 ? 'PASS' : 'REVIEW',
          ItemBreakdown: breakdownParts.join(' | '),
          Language: doc.getAttribute('lang') || 'th',
          Template: doc.getAttribute('data-template') || 'academic'
        },
        true
      );
    }
  }

  function resetQuiz(keepLearnerInfo) {
    quizState.answers = {};
    quizState.unansweredSet = {};
    quizState.lastSubmission = null;

    if (!keepLearnerInfo) {
      var form = document.getElementById('quizForm');
      if (form) form.reset();
    }

    var reportSection = document.getElementById('quizReportSection');
    if (reportSection) reportSection.classList.add('is-hidden');

    hideError();
    renderQuestions();
  }

  function init() {
    var form = document.getElementById('quizForm');
    var resetBtn = document.getElementById('quizResetBtn');
    var printBtn = document.getElementById('quizPrintBtn');
    var retakeBtn = document.getElementById('quizRetakeBtn');

    if (!form) return;

    renderQuestions();

    form.addEventListener('submit', handleSubmit);

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        resetQuiz(true);
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    if (retakeBtn) {
      retakeBtn.addEventListener('click', function () {
        resetQuiz(true);
        var quizEl = document.getElementById('quiz');
        if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  window.VibeQuiz = {
    refreshLanguage: function () {
      renderQuestions();
      renderReport();
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})();
