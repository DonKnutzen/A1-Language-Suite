const CACHE="deutsch-a1-guide-menu-v260-android-audio-262-vertiefung-264-radio-270-radio-271-why-273-strings-274-leaderboard-275-lektion1-276-limits-277-letter-names-278-klarheit-279-shortcuts-280-karten-281-play-all-282-audit-283-audit-284-zusammen-285-audio-dock-286-recap-1-recap-2-woerter-287-man-288-man-289-erklaerung-290-ui-lang-en-1-lesson-recap-1-chime-1";
const PREFIX="deutsch-a1-";
const ASSETS=["../shared/recap-sheet.js?v=lesson-recap-1","../shared/recap-sheet.css?v=lesson-recap-1","./recap-content.js?v=erklaerung-290","../shared/guide-follow.js?v=guide-words-259","../shared/radio-recordings.js?v=radio-258","../shared/radio-audio.js?v=radio-258","../shared/guide-language.js?v=audit-283","../shared/audio-dock.js?v=audio-dock-286","../shared/lesson-audio-guide.js?v=audio-dock-286","./guided-audio.js?v=guide-words-259","../shared/lesson-audio-guide.css?v=audio-dock-286","../shared/game-strings-notes.js?v=strings-274","../shared/game-hard-mode.js?v=chime-1","../shared/game-hard-mode.css?v=radio-270","../francais/hard-mode-arcade.js?v=arcade-232","../francais/lesson-challenge.css?v=compact-hardmode-191","../francais/hard-mode-games.css?v=arcade-232","../shared/answer-explain.js?v=why-273","../shared/answer-explain.css?v=explain-218","../shared/explain-de.js?v=explain-219","../shared/answer-feedback.js?v=answer-autoplay-179","../shared/lesson-vocabulary-plan.js?v=erklaerung-290","../shared/lesson-lexicon.js?v=erklaerung-290","../shared/lesson-foundations.js?v=erklaerung-290","./question-content.js?v=erklaerung-290","../shared/dialogue-voices.js?v=dialogue-168","../shared/hard-mode-achievement.css?v=flaggen-244","../shared/review-audio.js?v=review-audio-141","../shared/review-audio.css?v=review-audio-141","../shared/daily-review.js?v=daily-165","../shared/daily-review.css?v=daily-165","../shared/writing-exam.js?v=writing-exam-1","../shared/writing-exam.css?v=writing-exam-1","../shared/vocabulary-content.js?v=vocab-decks-150","../shared/vocabulary-trainer.js?v=erklaerung-290","../shared/vocabulary-trainer.css?v=vocabulary-pairs-160","./hard-mode.css?v=parity-137","./review-practice.css?v=mistake-history-155","./hard-mode-content.js?v=pruefung-240","./deepening.css?v=woerter-287","./deepening-tidy.js?v=tidy-209","../shared/quiz-show.js?v=quiz-classes-221","../shared/quiz-show.css?v=entry-213","./hard-mode.js?v=chime-1","./review-practice.js?v=noten-241","./listening-audio.js?v=reports-144","./listening-player.js?v=pruefung-239","./pronouns.js?v=audit-283","./answer-audio.js?v=reports-129","../shared/learning-oak.js?v=oak-compact-115","../shared/learning-oak.css?v=oak-compact-115","../shared/course-home.css?v=home-112","./comprehension-content.js?v=pruefung-240","../shared/comprehension.js?v=german-audio-119","../shared/comprehension.css?v=inviting-checks-116","../shared/text-size.js?v=text-size-103","./deepening-content.js?v=erklaerung-290","./applications.js?v=man-288","./study.js?v=woerter-287","../shared/exercise-review.js?v=answer-autoplay-179","../shared/bug-reports.js?v=reports-239","./", "./index.html", "./manifest.json", "./styles.css?v=play-all-282", "../shared/lesson-ui.css?v=shortcuts-280", "../shared/config.js", "../shared/profile.js?v=ui-lang-en-279", "../shared/streak.js?v=streak-visible-111", "../shared/learning.js", "../shared/practice-progress.js?v=48", "./lesson-content.js?v=erklaerung-290", "../shared/lesson-guide.js", "../shared/lesson-topic-info.js", "../shared/grammar-ui.js?v=audit-284", "../shared/exercise-engine.js?v=chime-1","../shared/answer-chime.js?v=chime-1", "../shared/pronunciation.js?v=letter-names-276", "../shared/voice-selection.js?v=android-audio-262", "./grammar-drills.js?v=pruefung-240","./page-checks.js?v=erklaerung-290","./assessments.js?v=chime-1", "./pronunciation.js?v=zusammen-285", "../shared/lesson-shortcuts.js?v=shortcuts-280","./lesson-flow.js?v=lesson-recap-1", "./app.js?v=lesson-recap-1", "./course-reset.js?v=german-depth-102"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request, {cache:'no-store'});
      if (response.ok) {
        event.waitUntil(cache.put(event.request, response.clone()).catch(() => {}));
        return response;
      }
      return await cache.match(event.request) || response;
    } catch {
      return await cache.match(event.request) || Response.error();
    }
  })());
});

