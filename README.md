# Dana Wu | Editorial Portfolio — Complete Website

This is the consolidated static website for GitHub Pages. The public website address is `https://danaawu.github.io` once published from the repository `danaawu/danaawu.github.io`.

## Included pages and features

- **Home:** editorial design, rotating Polaroid links, About Me headshot, matching organza-style My Work and Contact cards, and flying envelope illustration. No runway opening animation.
- **About Me:** five-photo carousel (beach photo first), and six interests including Fashion.
- **Work → Photography & Videography → Photos → Off the Path:** photo essay, 12-photo gallery, and PDF.
- **Work → Photography & Videography → Videos → Class Montage:** included playable MP4.
- **Work → Photography & Videography → Videos → Digital Story:** film placeholder, editable story text, 'The Journey to Motherhood' infographic with three full clickable citations, plus an optional second infographic slot.
- **Work → Advertising Creative:** M6 Travel Club case study (single project).
- **Work → Writing:** three separate fictional classroom writing pieces, labeled as fictional.
- **Contact:** form set to the previously provided Formspree endpoint, LinkedIn link, and feedback messages.
- Imbue + Garet fonts; upright, softer typography and consistent Work navigation on all pages.

## Publish to GitHub Pages

1. Extract the complete ZIP.
2. Open `https://github.com/danaawu/danaawu.github.io` and select **Add file → Upload files**.
3. Upload **everything inside the extracted folder**, including the `assets` subfolders, to the repository root. Do not upload the ZIP itself.
4. Commit changes. In Settings → Pages, ensure **Deploy from a branch** with `main` and `/(root)`.
5. Open `https://danaawu.github.io` and press Ctrl+Shift+R to see the newest version.

## If you only want to install this latest change

Use `Dana_Wu_Digital_Story_Infographic_And_Contact_Update.zip` instead: it contains `work.html`, `contact.html`, `site-config.js`, `script.js`, `styles.css`, and `assets/digital-story/the-journey-to-motherhood.webp`. Upload the contents, preserving the directory structure.

## Digital Story content still needed

Edit **Digital Story** text using **EDIT TEXT → SAVE PAGE FILE** on the Work page, then replace the exported `work.html` in GitHub. Or edit `work.html` directly.

To publish a film, place an MP4 in `assets/digital-story/` (or use a YouTube link) and update `digitalStoryVideoUrl` in `site-config.js`. The included first infographic is fully set up. If adding a second infographic in future, put it in `assets/digital-story/`, set `digitalStoryInfographic2` to that file, and change `showSecondInfographic` to `true`.

## Contact setup

The form is already wired to `https://formspree.io/f/mpprpoww` as previously supplied. It submits via an HTML form, with AJAX feedback when JavaScript is available. The LinkedIn URL is set to `https://www.linkedin.com/in/danaawu`. The Formspree account must be activated and capable of receiving messages. **Test the published form by sending one message and verifying delivery**; this package cannot confirm email delivery from the service. Avoid uploading credentials to your public GitHub repository.

The other project content is unchanged.


## December 2026 — documentary background update

The Digital Story page now has three contextual paragraphs under the documentary-video area about the filmmaker's mother, PCOS and infertility, twin preterm birth statistics, and fetal mortality risks, with an accessible list of authoritative sources. These statements include the requested July 20, 1973 birth date, which will be public. The film file remains a placeholder, pending upload. Source notes distinguish fetal deaths at 20 weeks or later from infant deaths after birth. This change only requires `work.html` and `styles.css` on GitHub Pages.


## Published-site cleanup (December 2026)

The Inspiration(s) category and page-editing/export controls have been removed from the public site on all four pages. To update text in the future, edit the HTML source or request a website update.

## Documentary video: player ready

The Digital Story player is configured to load **`assets/digital-story/motherhood-documentary.mp4`**. The documentary is **NOT included**, because its finished MP4 has not been shared here.

1. Export from Adobe Premiere Pro using H.264 / MP4.
2. Name the exported file exactly **`motherhood-documentary.mp4`**.
3. Upload the MP4 to the GitHub repo path **`assets/digital-story/motherhood-documentary.mp4`**.
4. Upload the new **`site-config.js`** at the repository root.
5. After GitHub Pages publishes, the film plays on Work > Photography & Videography > Videos > Digital Story. No HTML editing required.

The video placeholder will continue to appear until the actual file exists at this path. If the video is too large for a browser upload (GitHub limits browser uploads to 25 MiB), use a smaller export or host it on YouTube as unlisted, and change `digitalStoryVideoUrl` in `site-config.js` to the YouTube video URL. GitHub blocks files over 100 MiB from regular Git pushes.
