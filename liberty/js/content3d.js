/* Muhh.96 — texts and their places on the timeline.
   Everything a non-developer may want to edit lives in this file.

   `at(id, sec)` is a moment: `sec` seconds into the part called `id`. The parts are
   hero · in (the glide down the salon and into the picture) · ch1 · ch2 · out (back into the salon, in winter) · finale · return.
   Inside the two chapters, seconds are seconds of film counted from the chapter's first frame of the film (24 frames
   each): chapter I counts from the film's frame 0 (it is entered on frame 36, 1.5 s), chapter II from its own frame 0.
   So a text that starts at at('ch2', 4.3) appears on the frame 4.3 s into chapter II. */
export function buildContent(at, end) {
  /* ---- Chapters (card, rail, overlay) ---- */
  const CHAPTERS = [
    {
      start: at('ch1', 1.5), end: at('ch2'),
      cardCaption: 'I/II, Showreel 2026',
      thumb: 'assets/paintings/showreel-thumb.webp',
      overlay: {
        year: '2026',
        title: 'Showreel',
        label: ['41 seconds', 'Edit, grade and sound', 'Muhh.96, UAE'],
        image: 'assets/paintings/showreel.webp',
        alt: 'A frame from the 2026 showreel: a Porsche crest in a dark garage.',
        text: [
          'The reel is the short version of the work: automotive film, AI concept ads and product pieces, cut so that every shot earns the next one.',
          'Edited, graded and finished in Premiere and After Effects. Where a piece is AI-assisted it is built from generated shots and directed like any other film.',
        ],
      },
    },
    {
      start: at('ch2'), end: at('out'),
      cardCaption: 'II/II, Automotive concept ads',
      thumb: 'assets/paintings/automotive-thumb.webp',
      overlay: {
        year: '2026',
        title: 'Automotive',
        label: ['Four films', 'AI visuals, edit and grade', 'Independent concept work'],
        image: 'assets/paintings/automotive.webp',
        alt: 'A red sports car under a dragon and a red sun, from the Nissan Dragon concept film.',
        text: [
          'Nissan Dragon, Porsche Panamera, Mustang Night Drive and Sonata: concept ads built from AI-generated shots and finished like a real spot — storyboard, cut, grade, sound.',
          'These are independent concepts, not affiliated with the marques. The films are made to be judged as film-making, not as advertising for anyone.',
        ],
      },
    },
  ];

  /* Card is hidden while the camera is between the two pictures. */
  const CARD_RANGES = [
    [at('ch1', 1.9), at('ch1', 4.6)],
    [at('ch2', 1.9), at('ch2', 5.2)],
  ];

  /* Rail is visible from the picture to the way out. */
  const RAIL_RANGE = [at('ch1', 1.6), at('out', 0.4)];

  /* ---- Scenes (texts over the film) ----
     type 'title'  : small label + big title bottom left, paragraph on the right
     type 'center' : one line in the middle of the screen
     width         : paragraph width in design pixels (1440 grid): 244, the width of the picture card it stands under
     phoneWidth    : its width on a phone (390 grid), where every paragraph sits in the middle of the screen
     scrim         : over the film every text sits on a soft dark scrim, 0.55 dark in its middle; a scene over bright
                     frames sets a darker one, so the paragraph keeps a contrast of 4.5:1
     <br class="wide"> in a title breaks the line on a computer only */
  const SCENES = [
    {
      id: 'hero', type: 'title', ranges: [[0, at('in', 1.6)], [at('return', 4.84), end + 1]],
      label: 'Mohamed Tawfik Anter, 2026', title: 'Stories shaped<br>frame by frame.',
      body: 'AI-driven visual production and cinematic storytelling for premium automotive and medical-aesthetics work, from the first idea to the final cut.', width: 244, phoneWidth: 300,
    },
    {
      id: 'reel', type: 'title', range: [at('ch1', 1.9), at('ch1', 5.2)],
      label: 'Showreel, 2026', title: 'The reel',
      body: 'Forty-one seconds of cars, light and product, cut so that every shot earns the next one.', width: 244, phoneWidth: 300, scrim: 0.8,
    },
    {
      id: 'craft', type: 'title', range: [at('ch1', 5.8), at('ch1', 9.6)],
      label: 'Edit · grade · sound', title: 'Built<br>frame by frame',
      body: 'Cut in Premiere, finished in After Effects. Every grade and every sound designed shot by shot.', width: 244, phoneWidth: 300, scrim: 0.75,
    },
    { id: 'earn', type: 'center', range: [at('ch1', 10.2), at('ch1', 14.4)], text: 'A shot is only worth it if it earns the one after it.', phoneWidth: 280, scrim: 0.7 },
    { id: 'cars', type: 'center', range: [at('ch1', 15.0), at('ch2', 1.2)], text: 'Now the cars.', phoneWidth: 240 },
    {
      id: 'auto', type: 'title', range: [at('ch2', 1.7), at('ch2', 5.4)],
      label: 'Automotive, 2026', title: 'Concept ads,<br>made to be felt',
      body: 'Nissan Dragon, Porsche Panamera, Mustang Night Drive, Sonata: AI-assisted films directed like real spots.', width: 244, phoneWidth: 300, scrim: 0.7,
    },
    { id: 'independent', type: 'center', range: [at('ch2', 5.8), at('ch2', 8.4)], text: 'Independent concept work. Not affiliated with the marques.', phoneWidth: 280, scrim: 0.75 },
    {
      id: 'onehand', type: 'title', range: [at('ch2', 8.8), at('ch2', 11.4)],
      label: 'Concept to final cut', title: 'One hand,<br>start to finish',
      body: 'Idea, storyboard, generated shots, edit, grade, sound: the whole film in one pair of hands.', width: 244, phoneWidth: 300, scrim: 0.8,
    },
    {
      id: 'finale', type: 'title', range: [at('out', 3.9), at('return', 0.55)],
      label: 'Dubai · 2026', title: 'Let’s make<br class="wide">the next one.',
      body: 'Mohamed Tawfik Anter, motion designer and video editor. Automotive and medical-aesthetics work, from the first idea to the final cut.', width: 244, phoneWidth: 320,
      bodyRange: [at('out', 3.9), at('finale', 3.1)],
    },
  ];

  /* "Watch again" is offered in the salon in winter. Scrolling on does the same as the button. */
  const AGAIN_RANGE = [at('finale', 3.1), at('return', 0.55)];

  /* How long the button takes to play the return to the salon by day, in milliseconds. */
  const AGAIN_MS = 5200;

  /* The scroll hint reads "watch again" from the way out of the last picture until the salon by day is back. */
  const HINT_AGAIN_RANGE = [at('out', 3.9), at('return', 4.84)];

  /* The pictures may not be touched: where the cursor says so (the salon at rest, by day and in winter). */
  const TOUCH_RANGES = [[0, at('in', 1.2)], [at('out', 4.2), at('return', 0.9)], [at('return', 4.84), end + 1]];

  return { CHAPTERS, CARD_RANGES, RAIL_RANGE, SCENES, AGAIN_RANGE, AGAIN_MS, HINT_AGAIN_RANGE, TOUCH_RANGES };
}
