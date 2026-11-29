/* =====================================================================
 * gift-content.js — EVERYTHING personal in What's Up Bro!! (the game for Mo) lives here.
 *
 * Edit the text in this file to change what Mo sees. You don't need to
 * touch any other file.
 *
 * Rules:
 *  - Each level has exactly 3 answer choices.
 *  - `correctIndex` is 0, 1 or 2 (0 = first choice, 1 = second, 2 = third).
 *  - Anything still in [SQUARE BRACKETS] is a personal detail you can
 *    swap in later. The game works fine with brackets left in.
 * ===================================================================== */

/* Who the gift is from / for. Shown on the welcome screen and letter. */
export const names = {
  from: "Shahariar",
  to: "Mo",
};

/* ---------------------------------------------------------------------
 * WELCOME SCREEN
 * ------------------------------------------------------------------- */
export const welcome = {
  title: "What's Up Bro!!",
  intro: "Mo, I made you a little game. There's something for you at the end.",
  playButton: "Play",
  signature: "Made for Mo by Shahariar",
};

/* ---------------------------------------------------------------------
 * THE THREE LEVELS
 * Reactions are written in Shahariar's voice.
 *  - correctReaction: shown when Mo picks the right answer (gets sparkle)
 *  - missedReaction:  shown when Mo picks a wrong answer (playful)
 * ------------------------------------------------------------------- */
export const levels = [
  /* LEVEL 1 — A shared memory
   * Based on: driving around in a Zipcar, chilling, listening to rap, getting food when the munchies hit. */
  {
    label: "Level 1",
    theme: "A shared memory",
    question: "What did a normal day with us usually look like?",
    choices: [
      "Studying at the library all afternoon",
      "Cruising around in a Zipcar, chilling with rap on, then grabbing food when the munchies hit",
      "Going to the gym at 5am",
    ],
    correctIndex: 1,
    correctReaction:
      "Exactly. Zipcar booked, rap turned up, nowhere to be, and a food run the second the munchies kicked in. Some of my favorite memories are just us in that car.",
    missedReaction:
      "Ha, nice try. We both know it was Zipcar, rap on, cruising around and chasing the munchies. Library? Never.",
  },

  /* LEVEL 2 — An inside joke
   * No specific joke yet, so the joke is that we can't remember one.
   * Swap in a real one any time: [ADD A PHRASE MO ALWAYS SAYS] */
  {
    label: "Level 2",
    theme: "An inside joke",
    question: "What's our best inside joke?",
    choices: [
      "Something so legendary it's written down somewhere",
      "Honestly? We were too busy driving around to remember any",
      "A meme from 2014 nobody else understands",
    ],
    correctIndex: 1,
    correctReaction:
      "Right answer. We laughed the whole time and somehow can't remember a single joke. That's kind of the joke.",
    missedReaction:
      "Good guess, but no. The truth is we were too busy cruising to write any of it down. Next ride, we're taking notes.",
  },

  /* LEVEL 3 — Something I admire about him
   * Based on: he encouraged me to go back to school and always wants me
   * to do something good. A really good influence. */
  {
    label: "Level 3",
    theme: "Something I admire",
    question: "What's one thing Mo kept pushing me to do?",
    choices: [
      "Drop everything and become a DJ",
      "Sleep in more",
      "Go back to school and build a real future",
    ],
    correctIndex: 2,
    correctReaction:
      "You got it. You pushed me to go back to school and towards something good. You've been a real good influence on me.",
    missedReaction:
      "Not quite. You kept telling me to go back to school. I listened, and I'm grateful for it.",
  },
];

/* Button text used between levels. */
export const ui = {
  nextLevel: "Next level",
  finalNext: "Unlock the gift",
  giftReadyTitle: "Gift unlocked",
  giftReadySubtitle: "You cleared all three levels. Something's waiting for you.",
  openGift: "Open your gift",
  playAgain: "Play again",
  bonusStarLabel: "Tap the star for a bonus message",
};

/* ---------------------------------------------------------------------
 * THE LETTER (revealed when the chest opens)
 * Each item in `paragraphs` is shown as its own paragraph.
 * ------------------------------------------------------------------- */
export const letter = {
  greeting: "Mo,",
  paragraphs: [
    "Real talk, I respect what you've built for yourself. Watching you do your thing makes me take my own goals more seriously.",
    "You told me to go back to school. You really pushed me towards something good, and I heard you.",
    "I'm learning to build apps now, and I wanted one of the first ones to be for you.",
  ],
  signoff: "— Shahariar",
};

/* ---------------------------------------------------------------------
 * BONUS MESSAGE (revealed by tapping the star on the letter)
 * Swap in something more specific later: [ADD A BONUS MEMORY OR INSIDE JOKE]
 * ------------------------------------------------------------------- */
export const bonus = {
  title: "Bonus unlocked",
  message:
    "You're not just my cousin, you're my brother. Blood. I've always looked up to you, and that's never changing. Whenever you come through, we're chilling again like old times. Rap on, windows down.",
};
