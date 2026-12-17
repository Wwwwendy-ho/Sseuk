// Sseuk (쓱) — Clean 3-Choice Onboarding + Optional 30s Placement Quiz
(function (global) {
  'use strict';

  function renderOnboarding(container, state, onComplete) {
    const cur = global.SseukCurriculum;
    let quizIdx = -1;
    let quizCorrect = 0;

    function drawPicker() {
      container.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Choose where to start">' +
          '<div class="modal-head">' +
            '<h2 class="modal-title">Sseuk · 쓱</h2>' +
          '</div>' +
          '<p class="modal-sub">Can you read Korean letters?</p>' +
          '<div class="ob-choice-list">' +
            '<button type="button" class="ob-choice ob-choice-primary" id="ob-zero-btn">' +
              '<strong>Start from zero (Hangul)</strong>' +
              '<span>Learn the alphabet, sounds &amp; first syllable blocks</span>' +
            '</button>' +
            '<button type="button" class="ob-choice" id="ob-basics-btn">' +
              '<strong>I know the basics</strong>' +
              '<span>Skip letters &amp; jump into survival Korean</span>' +
            '</button>' +
            '<button type="button" class="ob-choice" id="ob-quiz-btn">' +
              '<strong>Find my level (30s quiz)</strong>' +
              '<span>6 quick questions to place you automatically</span>' +
            '</button>' +
          '</div>' +
        '</div>';

      container.querySelector('#ob-zero-btn').addEventListener('click', function () {
        onComplete({ tier: 'complete_beginner', stageId: 'cb-vowels', fromQuiz: false });
      });

      container.querySelector('#ob-basics-btn').addEventListener('click', function () {
        onComplete({ tier: 'beginner', stageId: 'beg-survival', fromQuiz: false });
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
      const headOpts = q.options.slice(0, 3);
      for (let i = headOpts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = headOpts[i];
        headOpts[i] = headOpts[j];
        headOpts[j] = tmp;
      }
      const displayOpts = headOpts.concat(q.options.slice(3));
      const optsHtml = displayOpts.map(function (opt) {
        const origIdx = q.options.indexOf(opt);
        return '<button type="button" class="quiz-opt" data-qopt="' + origIdx + '">' + opt.label + '</button>';
      }).join('');

      container.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Placement Quiz">' +
          '<div class="modal-head">' +
            '<h2 class="modal-title">Quick Check (' + (quizIdx + 1) + '/' + total + ')</h2>' +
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
            const placed = cur.scorePlacement('complete_beginner', quizCorrect);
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
            '<h2 class="modal-title">Starting Stage</h2>' +
            '<span class="tier-badge">' + quizCorrect + '/' + cur.PLACEMENT_QUESTIONS.length + '</span>' +
          '</div>' +
          '<p class="modal-sub">Placed in <strong>' + cur.getTier(placed.tier).label + ' · ' + stage.title + '</strong>. You can switch stages anytime.</p>' +
          '<div class="cta-row">' +
            '<button type="button" class="btn-secondary" id="ob-anki-go">Open Anki</button>' +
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
