# Lolo

The portfolio of Leonie Manola Liechti: a magazine you can flip through, page by page, shown alone in a white room like a piece in a gallery. Everything happens inside the magazine: pull a corner or drag a page to turn it, click anything to look closer, click a picture to go inside it. Plain HTML, CSS and JavaScript, nothing to install.

## Edit the content

Everything lives in `js/content.js`:

- `PROJECTS`: one page per project, with a summary and a PDF from `papers/`. The slide pictures are in `assets/img/projects/`.
- `VIDEOS`: put upright mp4 files in `assets/video/` and write the path in `file`. Until then the page says "coming soon".
- `SENTENCE`: the sentence on page 5.
- `DIVES`: the pictures you can go inside, in order, and the spot the camera flies to.
- `PAGES`: the text on every page. Odd numbers are left-hand pages, even numbers right-hand. Keep the total number even.

After a change, raise the `?v=` number in `index.html` so visitors get the new files.

## Other files

- `js/flipbook.js`: turning and bending the pages, looking closer, the moving text
- `js/dive.js`: going inside the pictures
- `css/style.css`: the design

## Preview

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.
