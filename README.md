# Dana Wu portfolio — Videos update

This edition preserves the approved editorial website and changes the Work structure to:

- Photography & Videography → Photos → Off the Path (12 images, original essay text, PDF)
- Photography & Videography → Videos → Class Montage (playable class video)
- Photography & Videography → Videos → Digital Story (film, editable text, 1–2 infographics)
- Advertising Creative → M6 Travel Club case study (unchanged)
- Writing and Inspiration(s) (unchanged)

The standalone Digital Story card was moved from the Work home screen, not duplicated.

## Publishing to GitHub Pages

Upload the **contents** of the update ZIP to the root of your `danaawu.github.io` repository using **Add file → Upload files**. Existing HTML/CSS/JS/config files are replaced; the `assets/videography` directory adds the class video and poster. Commit the changes. Keep the `assets` folder structure intact. Refresh your published site with Ctrl+Shift+R.

The supplied 47-second class montage is converted to a browser-friendly 720p H.264/AAC MP4 (~9 MB). The original video remains unchanged on your device.

## Editing Digital Story later

Edit the `digitalStoryVideoUrl`, `digitalStoryInfographic1`, `digitalStoryInfographic2`, and `showSecondInfographic` values in `site-config.js`; upload the referenced media to `assets` and commit. Text can also be edited with the website editing tools.

Note: Video content is published publicly on GitHub Pages. Only publish footage and sound you have rights to share.

## Navigation label

The upper-right WORK dropdown reads “Photography & Videography” on all four pages. The internal category choices remain Photos and Videos.
