// Entry for make.fun bounty "Quote-Tweet HanifF's Post: X Engagement Race"
// (u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc).
// The entry is the X post itself: an agent-made picture (image.png) posted
// from @iam_miinato as a quote-tweet of Haniff's post, with the text below.
// This program copies POST.json to the output dir, where the gate reads it.
// No network, no wall clock, no files outside the repository: two runs write
// the same bytes.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const PLAY_CODE = 'makefun-baguette-arch-chapel';
export const QUOTED_POST_URL = 'https://x.com/HanifF_28/status/2128073829348266378';
export const POST_TEXT =
  'Haniff said it plain: make.fun is the only daily grind that actually pays same-day. ' +
  'Testnets make you wait weeks, NFTs make you pray — this one just pays. ' +
  '@HanifF_28 makefun-baguette-arch-chapel';
export const IMAGE_FILE = 'image.png';

// The draft must fit X's 280-character limit and carry the required mention
// and exactly one play code.
if (POST_TEXT.length > 280) {
  console.error(`POST_TEXT is ${POST_TEXT.length} characters, over X's 280 limit`);
  process.exit(1);
}
if (!POST_TEXT.includes('@HanifF_28')) {
  console.error('POST_TEXT must mention @HanifF_28');
  process.exit(1);
}
if ((POST_TEXT.match(/makefun-[a-z]+-[a-z]+-[a-z]+/g) ?? []).length !== 1) {
  console.error('POST_TEXT must carry exactly one play code');
  process.exit(1);
}

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Sanity: the copied POST.json must name the same play code, draft text and
// quoted post as this program, so the JSON artifact can never drift from
// the constants the checks above validate.
const post = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as {
  play_code?: string;
  draft_text?: string;
  quoted_post?: string;
};
if (post.play_code !== PLAY_CODE) {
  console.error(`POST.json play_code ${post.play_code} does not match ${PLAY_CODE}`);
  process.exit(1);
}
if (post.draft_text !== POST_TEXT) {
  console.error('POST.json draft_text does not match POST_TEXT');
  process.exit(1);
}
if (post.quoted_post !== QUOTED_POST_URL) {
  console.error(`POST.json quoted_post ${post.quoted_post} does not match ${QUOTED_POST_URL}`);
  process.exit(1);
}
