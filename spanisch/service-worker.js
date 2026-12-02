const CACHE="spanisch-a1-es-finale-8";
const PREFIX="spanisch-a1-";
const ASSETS=["./","./index.html","./manifest.json","./styles.css?v=es-recap-6","../shared/lesson-ui.css?v=shortcuts-280","../shared/course-home.css?v=home-112","../shared/learning-oak.css?v=oak-compact-115","../shared/daily-review.css?v=daily-165","../shared/review-audio.css?v=review-audio-141","../shared/comprehension.css?v=inviting-checks-116","../shared/vocabulary-trainer.css?v=vocabulary-pairs-160","../shared/answer-explain.css?v=explain-218","../shared/recap-sheet.css?v=recap-1","../shared/writing-exam.css?v=writing-exam-1","../shared/lesson-audio-guide.css?v=audio-dock-286","../francais/hard-mode.css?v=buttons-132","../shared/quiz-show.css?v=entry-213","../francais/lesson-challenge.css?v=compact-hardmode-191","../francais/hard-mode-games.css?v=arcade-232","../shared/game-hard-mode.css?v=arcade-colors-1","../shared/hard-mode-achievement.css?v=flaggen-244","./review-practice.css?v=es-parity-1","../shared/icons/spanisch-180.png","../shared/icons/spanisch.svg","../shared/config.js","../shared/text-size.js?v=text-size-103","../shared/profile.js?v=es-shortcuts-7","../shared/learning-oak.js?v=es-parity-1","../shared/streak.js?v=streak-visible-111","../shared/learning.js","../shared/answer-feedback.js?v=answer-autoplay-179","../shared/practice-progress.js?v=48","./data.js?v=es-review-263","./lesson-content.js?v=es-review-263","./deepening-content.js?v=es-steps-267","./check-content.js?v=es-steps-267","./lesson-practice.js?v=es-modules-3","./comprehension-content.js?v=es-listening-2","./mastery-specs.js?v=es-modules-3","./mastery.js?v=es-modules-3","../shared/comprehension.js?v=es-listening-2","../shared/lesson-guide.js","../shared/lesson-topic-info.js","../shared/grammar-ui.js?v=dialog-45","../shared/exercise-review.js?v=es-parity-1","./answer-audio.js?v=es-parity-1","../shared/exercise-engine.js?v=es-parity-1","../shared/pronunciation.js?v=es-review-265","../shared/voice-selection.js?v=android-audio-262","../shared/dialogue-voices.js?v=es-parity-1","../shared/guide-language.js?v=es-shortcuts-7","../shared/guide-follow.js?v=guide-words-259","../shared/audio-dock.js?v=audio-dock-286","../shared/lesson-audio-guide.js?v=es-shortcuts-7","../shared/lesson-shortcuts.js?v=es-finale-8","../shared/lesson-flow.js?v=es-finale-8","../shared/daily-review.js?v=daily-165","../shared/review-audio.js?v=review-audio-141","./review-practice.js?v=es-parity-1","./vocabulary.js?v=es-finale-8","./hard-mode-content.js?v=es-finale-8","../shared/quiz-show.js?v=es-finale-8","../francais/hard-mode-arcade.js?v=es-finale-8","../shared/game-strings-notes.js?v=es-finale-8","../shared/game-hard-mode.js?v=es-finale-8","./hard-mode.js?v=es-finale-8","./recap-content.js?v=es-recap-6","../shared/recap-sheet.js?v=es-recap-6","../shared/writing-exam.js?v=es-recap-6","../shared/vocabulary-trainer.js?v=es-vocab-4","./app.js?v=es-finale-8","../shared/answer-explain.js?v=es-explain-5","../shared/explain-es.js?v=es-explain-5","../shared/bug-reports.js?v=es-parity-1"];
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

