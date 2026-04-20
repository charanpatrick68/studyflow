/**
 * SM-2 simplified spaced repetition algorithm.
 * quality: 0 = Again, 1 = Good, 2 = Easy
 */
export function getNextReview(card, quality) {
  const now = Date.now();
  let { interval = 1, easeFactor = 2.5, repetitions = 0 } = card;

  if (quality === 0) {
    interval = 1;
    repetitions = 0;
  } else if (quality === 1) {
    interval = repetitions === 0 ? 1 : Math.round(interval * easeFactor);
    repetitions++;
  } else {
    interval = repetitions === 0 ? 4 : Math.round(interval * easeFactor * 1.3);
    repetitions++;
    easeFactor = Math.min(3.0, easeFactor + 0.15);
  }

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    nextReview: now + interval * 86400000,
    lastQuality: quality,
  };
}

/**
 * Returns true if a card is due for review right now.
 */
export function isDue(card) {
  return !card.nextReview || Date.now() >= card.nextReview;
}
