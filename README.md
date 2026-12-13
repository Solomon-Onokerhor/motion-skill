# Make motion graphic videos with Claude Code

No After Effects and no editing app. Claude writes the video as code, and your computer turns it into an MP4.

## What you need
- A computer (Windows, Mac or Linux)
- Claude Code, which needs a paid Claude plan or API credit: https://code.claude.com/docs
- Node.js: https://nodejs.org
- The `brand-motion-ad` skill: [download the zip](https://github.com/Solomon-Onokerhor/motion-skill/raw/main/brand-motion-ad.zip)

## Set it up
1. Install Node.js and Claude Code.
2. Unzip `brand-motion-ad.zip` into your Claude skills folder:
   - Windows: `C:\Users\YOUR-NAME\.claude\skills\`
   - Mac or Linux: `~/.claude/skills/`
3. Make an empty folder for your video, and open Claude Code inside it.

## Make your first video
1. Add one or two ads you like to the folder.
2. Add the real logo and colours of the brand.
3. Type something like:

   > Use the brand-motion-ad skill. Make a 15-second ad for [brand]. The viewer should remember [one thing]. Study the reference videos in this folder first, and show me the plan before you build.

4. Read the plan and change what you don't like.
5. Watch the render, then tell Claude exactly what is wrong: "the second line leaves too fast", "the logo feels small".
6. Repeat until it looks right. It is not one prompt.

## Add a voice (optional)
1. Make an account at https://elevenlabs.io and create an API key.
2. Save it in a file called `.env.local` in your video folder: `ELEVENLABS_API_KEY=your-key`
3. Ask Claude to write a short voice-over and generate it with ElevenLabs.

Never post or share your API key.

## Tips
- Keep it short. Ten to twenty seconds is plenty.
- One thing on screen at a time.
- Use music you're allowed to post.
- If you make an ad for a brand that didn't ask, label it "concept, not official".
