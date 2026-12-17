# Link-preview video (`public/og/home.mp4`)

`public/og/home.mp4` is the `og:video` on the home page (`index.astro` passes it to `Seo.astro`). Shares that play video get a 6 s loop of an ink line-art figure walking in place, with the name, the role and the URL. The still `og:image` (`/og/home.png`) stays as the fallback.

Made outside this repo (nothing is added to `package.json`). The scene source lives in `/tmp/lineart-scene`, which is not kept.

1. Clone `JDhruv14/line-art-animation` (MIT) into an empty directory. Its `lib/ink.ts` and `lib/gait.ts` are the drawing primitives and walk solver.
2. Strip the types from those two files into the scene folder, keeping the MIT notice, and draw the figure and text in an HTML page at 1200 x 630 on the site's paper colour (`#faf9f5`).
3. Render 180 frames (30 fps, 6 s, the last frame equals the first) with the Playwright headless Chromium already installed, one PNG per frame.
4. Encode: `ffmpeg -framerate 30 -i frame_%04d.png -c:v libx264 -pix_fmt yuv420p -profile:v high -crf 23 -movflags +faststart -an public/og/home.mp4`. It comes out around 105 KB.

Changing the text means editing the HTML and re-rendering. Keep the file under 1.5 MB, and keep `+faststart` so it plays before the whole file downloads.
