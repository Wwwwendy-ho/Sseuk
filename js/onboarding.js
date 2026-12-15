// Sseuk (쓱) — Onboarding Difficulty Picker & Optional Placement Quiz
(function (global) {
  'use strict';

  function renderOnboarding(container, state, onComplete) {
    const cur = global.SseukCurriculum;
    let selectedTier = state.tier || 'complete_beginner';
    let quizIdx = -1;
    let quizCorrect = 0;

    function drawPicker() {
      const tiersHtml = cur.TIERS.map(function (t) {
        const cls = t.id === selectedTier ? 'tier-card selected' : 'tier-card';
        return (
          '<button type="button" class="' + cls + '" data-tier="' + t.id + '">' +
            '<span class="tier-badge">' + t.badge + '</span>' +
            '<span class="tier-name">' + t.label + '</span>' +
            '<span class="tier-desc">' + t.desc + '</span>' +
          '</button>'
        );
      }).join('');

      container.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Choose your Korean level">' +
          '<div class="modal-head">' +
            '<h2 class="modal-title">Welcome to Sseuk (쓱)</h2>' +
            '<span class="tier-badge">HANGUL → FLUENT</span>' +
          '</div>' +
          '<p class="modal-sub">Pick your starting level, or take a 30-second quiz to narrow down your exact stage.</p>' +
          '<div class="tier-grid">' + tiersHtml + '</div>' +
          '<div class="cta-row">' +
            '<button type="button" class="btn-secondary" id="ob-quiz-btn">30s Placement Quiz</button>' +
            '<button type="button" class="btn-primary" id="ob-start-btn">Start Learning</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-tier]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedTier = btn.getAttribute('data-tier');
          drawPicker();
        });
      });

      container.querySelector('#ob-start-btn').addEventListener('click', function () {
        const tierObj = cur.getTier(selectedTier);
        onComplete({ tier: tierObj.id, stageId: tierObj.defaultStage, fromQuiz: false });
      });

      container.querySelector('#ob-quiz-btn').addEventListener('click', function () {
        quizIdx = 0;
        quizCorrect = 0;
        drawQuiz();
      });
    }

    function drawQuiz() {
      const q = cur.PLACEMENT_QUESTIONS[quizIdx];
      const total = cur.PLACEMENT_QUESTIONS.length;
      const optsHtml = q.options.map(function (opt, idx) {
        return '<button type="button" class="quiz-opt" data-qopt="' + idx + '">' + opt.label + '</button>';
      }).join('');

      container.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Placement Quiz">' +
          '<div class="modal-head">' +
            '<h2 class="modal-title">Placement Quiz (' + (quizIdx + 1) + '/' + total + ')</h2>' +
            '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:12px" id="ob-back-btn">Back</button>' +
          '</div>' +
          '<p class="modal-sub">' + q.prompt + '</p>' +
          '<div class="quiz-ko">' + q.ko + '</div>' +
          '<div class="quiz-grid">' + optsHtml + '</div>' +
        '</div>';

      container.querySelector('#ob-back-btn').addEventListener('click', drawPicker);

      container.querySelectorAll('[data-qopt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const opt = q.options[Number(btn.getAttribute('data-qopt'))];
          if (opt && opt.correct) quizCorrect += 1;
          quizIdx += 1;
          if (quizIdx < total) {
            drawQuiz();
          } else {
            const placed = cur.scorePlacement(selectedTier, quizCorrect);
            const stage = cur.getStage(placed.stageId);
            drawQuizResult(placed, stage);
          }
        });
      });
    }

    function drawQuizResult(placed, stage) {
      container.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Placement Result">' +
          '<div class="modal-head">' +
            '<h2 class="modal-title">Your Starting Stage</h2>' +
            '<span class="tier-badge">' + quizCorrect + '/' + cur.PLACEMENT_QUESTIONS.length + ' RIGHT</span>' +
          '</div>' +
          '<p class="modal-sub">We placed you in <strong>' + cur.getTier(placed.tier).label + ' → ' + stage.title + '</strong>. You can switch stages anytime.</p>' +
          '<div class="cta-row">' +
            '<button type="button" class="btn-secondary" id="ob-anki-go">Open Anki Mode</button>' +
            '<button type="button" class="btn-primary" id="ob-scroll-go">Start Scrolling</button>' +
          '</div>' +
        '</div>';

      container.querySelector('#ob-scroll-go').addEventListener('click', function () {
        onComplete({ tier: placed.tier, stageId: placed.stageId, mode: 'scroll', fromQuiz: true });
      });
      container.querySelector('#ob-anki-go').addEventListener('click', function () {
        onComplete({ tier: placed.tier, stageId: placed.stageId, mode: 'anki', fromQuiz: true });
      });
    }

    container.classList.remove('hidden');
    drawPicker();
  }

  global.SseukOnboarding = { renderOnboarding: renderOnboarding };
})(window);
