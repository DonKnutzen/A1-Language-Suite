const CACHE="francais-a2-guide-menu-v260-android-audio-262-vertiefung-264-radio-270-radio-271-why-273-strings-274-leaderboard-275-limits-277-letter-names-278-shortcuts-280-audio-dock-286-recap-1-recap-2-ui-lang-en-1-lesson-recap-1-chime-1";
const PREFIX="francais-a2-";
const ASSETS=["../shared/recap-sheet.js?v=lesson-recap-1","../shared/recap-sheet.css?v=lesson-recap-1","./recap-content.js?v=recap-1","../shared/guide-follow.js?v=guide-words-259","../shared/radio-recordings.js?v=radio-258","../shared/radio-audio.js?v=radio-258","../shared/guide-language.js?v=vertiefung-264","../shared/audio-dock.js?v=audio-dock-286","../shared/lesson-audio-guide.js?v=audio-dock-286","../francais/guided-audio.js?v=guide-words-259","../shared/lesson-audio-guide.css?v=audio-dock-286","./","./index.html","./manifest.json","./review-practice.css?v=a2-22","./hard-mode.css?v=a2-22","../shared/quiz-show.css?v=entry-213","./lesson-challenge.css?v=a2-22","./hard-mode-games.css?v=a2-22","./sentence-writing.css?v=a2-22","../shared/game-hard-mode.css?v=radio-270","../shared/course-home.css?v=home-112","../shared/lesson-ui.css?v=shortcuts-280","../shared/comprehension.css?v=inviting-checks-116","../shared/learning-oak.css?v=oak-compact-115","../shared/vocabulary-trainer.css?v=vocabulary-pairs-160","../shared/daily-review.css?v=daily-165","../shared/writing-exam.css?v=writing-exam-1","../shared/review-audio.css?v=review-audio-141","../shared/hard-mode-achievement.css?v=flaggen-244","../shared/answer-explain.css?v=explain-218","../shared/config.js","../shared/text-size.js?v=text-size-103","../shared/profile.js?v=ui-lang-en-279","../shared/learning-oak.js?v=oak-compact-115","../shared/streak.js?v=streak-visible-111","../shared/learning.js","../shared/answer-feedback.js?v=answer-autoplay-179","../shared/practice-progress.js?v=48","./data.js?v=a2-22","./mastery-specs.js?v=a2-22","./mastery.js?v=chime-1","../shared/lesson-topic-info.js","../shared/grammar-ui.js?v=a2-course-176","../shared/exercise-review.js?v=answer-autoplay-179","./intro-listening.js?v=a2-22","./answer-audio.js?v=a2-22","../shared/exercise-engine.js?v=chime-1","../shared/answer-chime.js?v=chime-1","../shared/pronunciation.js?v=letter-names-276","../shared/voice-selection.js?v=android-audio-262","../shared/dialogue-voices.js?v=dialogue-166","./listening-audio.js?v=android-fallback-248","./deepening-content.js?v=a2-22","./grammar-practice.js?v=a2-22","./deepening.js?v=a2-22","./comprehension-content.js?v=a2-22","../shared/comprehension.js?v=inviting-checks-116","./listening-player.js?v=a2-22","./hard-mode-content.js?v=a2-22","./lesson-challenge.js?v=chime-1","../shared/quiz-show.js?v=quiz-classes-221","./hard-mode-arcade.js?v=a2-22","./hard-mode-pilot.js?v=limits-275","../shared/game-strings-notes.js?v=strings-274","../shared/game-hard-mode.js?v=chime-1","./hard-mode.js?v=chime-1","./sentence-writing-content.js?v=a2-22","./sentence-writing.js?v=a2-22","../shared/lesson-vocabulary-plan.js?v=didactic-161","../shared/lesson-foundations.js?v=noten-241","../shared/lesson-shortcuts.js?v=shortcuts-280","./lesson-flow.js?v=lesson-recap-1","./en.js?v=a2-22","./i18n.js?v=a2-22","../shared/daily-review.js?v=daily-165","../shared/writing-exam.js?v=writing-exam-1","../shared/review-audio.js?v=review-audio-141","./review-practice.js?v=noten-241","../shared/lesson-lexicon.js?v=didactic-161","../shared/vocabulary-content.js?v=a2-course-154","./foundations.js?v=a2-22","./course-scope.js?v=a2-22","../shared/vocabulary-trainer.js?v=a2-course-162","./telc-exam.js?v=a2-22","./app.js?v=lesson-recap-1","./course-reset.js?v=a2-22","../shared/answer-explain.js?v=why-273","../shared/explain-fr.js?v=explain-219","../shared/bug-reports.js?v=reports-239"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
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

