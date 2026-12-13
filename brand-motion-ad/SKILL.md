---
name: brand-motion-ad
description: Make a short brand motion-graphic ad (10 to 25 seconds) as Remotion code. Use when someone asks for a motion graphic, product ad, app promo, launch video or spec ad, from a brand name, a product or reference videos.
---

# Brand motion ad

Build the ad as code with Remotion (React), then render it to MP4. The craft is in how things move and how long they rest, not in how a paused frame looks.

`starter/` is a working 8-second example with a made-up brand. Copy it, run `npm install`, then `npm run dev` to preview or `npm run render` to export.

## 1. Ask before building
- Brand and product, and the one thing the viewer should remember.
- Who watches it, and a real moment from their day where the product matters. Do not invent one.
- Where it will play: landscape 1920x1080 or vertical 1080x1920.
- Real logo and colour files. Never draw a stand-in for a brand mark.
- One or two ads they like, if they have any.

If the brand did not ask for the ad, put "Unofficial concept" on the end card.

## 2. Study the references frame by frame
Sampling 1 or 2 frames a second shows what is on screen, not how it moves. Sample at 15 fps:

    ffmpeg -i ref.mp4 -vf "fps=15,scale=320:-1,tile=6x5" sheet_%02d.png

Write down how words arrive, how they leave, what each transition does and how long each beat rests. Borrow the rules, never their footage or assets.

## 3. Write the beats first
A structure that works for app ads:
1. Hook: a question or promise in plain words, on screen within 1 second.
2. "Meet [brand]": the logo grows out of the type.
3. A fast push or wipe into the product.
4. One big graphic that stands for the product (a road, a wave, a stream).
5. One interaction on the product, not a full walkthrough.
6. The variety in one shot: a fan or row of cards.
7. Call to action, then the logo.

For each beat write the line and one verb for its movement (drop, stretch, snap, flood). If two neighbouring beats share a verb, change one. Show the beat list and get a yes before writing code.

## 4. Motion rules
- One thing on screen at a time, centred, with lots of empty space.
- Body lines are medium weight, about 45 to 75 px at 1080p. Only the logo lockup gets big. On vertical video, headlines fill about 80% of the width.
- Words arrive blurred and become sharp within a few frames, about 4 frames apart.
- Exits are a short directional blur. Avoid plain fades.
- A new word can land in the brand colour, then settle to ink.
- Hold the full brand colour back until the brand arrives.
- Once a line has landed, hold it at least 0.5 s plus 0.2 s per word. Measure this in the render.
- Inside a phone screen, move the camera in (about 1.5x) so the text is readable, and let key objects leave the phone and fill the frame.
- Change screens inside a phone with an app-style push, not a crossfade.
- Two words being swapped must never cross each other.
- For heavy type: each word falls as one block, squashes on impact, rebounds, and shakes the camera a little.

## 5. Sound
Cut to music. A pile of clicks and pops with no music sounds cheap. Agree the track first, use music you are licensed to post (skip tracks registered with Content ID), add a few effects on real events, and put the drop on the turn of the story.

## 6. Check before you show it
- Render a moving test of the hardest 3 to 4 seconds early. Stills are not a test.
- Watch the whole render, then check a contact sheet for overlaps, cut-off text and dead holds with nothing to read.
- Check every price, name and claim on screen with the person.
- Watch it at phone size.

## Remotion licence
Remotion is free for individuals and very small companies. Larger companies need a paid licence: https://www.remotion.dev/license
