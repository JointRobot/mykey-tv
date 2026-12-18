# MyKey TV cinematic shorts (YouTube)

Free pipeline, no paid tools: SVG scene + camera in `engine.js` (deterministic `renderAt(t)`), characters come from `defs.html`
(copied from index.html "Character library"; re-copy if characters change), kids voices from Kokoro (`voice.py`),
synthesised sound effects + ukulele music bed (`sfx.py`), frames filmed with Playwright (`film.js`), muxed with ffmpeg.

Run (from a scratch folder holding these files, kokoro model files in ../kk):
1. `python3 voice.py`  -> voice.json + vo*.wav (edit the line list L first: time, who, text)
2. `python3 build.py`  -> episode.html
3. `python3 sfx.py`    -> audio.wav (edit the cue list C to match the action)
4. `node film.js 0 462 & node film.js 462 924 & wait` (24 fps x seconds) -> frames/
5. `ffmpeg -framerate 24 -i frames/f%05d.jpg -i audio.wav -c:v libx264 -crf 35 -pix_fmt yuv420p -c:a aac -b:a 56k -ar 32000 -ac 1 main.mp4`
6. append the subscribe end card (5.5 s) and upload to the MyKey TV channel.

Style rules (Peppa-simple): flat bright colours, clear framing, ONE gag per scene, same signature sounds each time
(boing, whoosh, ta-da), laughing finale. Keep uploads under ~3.8 MB for the Chrome upload tool.
Pilot: "Zefu and the Runaway Balloon" (this folder is its source).
