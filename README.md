# Lolo

The portfolio of Leonie Manola Liechti, Business Design student at IED Barcelona: a magazine you can flip through, page by page, shown alone in a white room like a piece in a gallery. Everything happens inside the magazine: pull a corner or drag a page to turn it; click the boxes, quotes, slides, timelines and stripes and they pop up to read; double-click to look closer; click a photo to go inside it. The issue is about the school work, four projects with four pages each; the art gets two pages. The cover is the graffiti leopard on a pink riso poster with a white star, in pink, white and black. Page 1 is about me. Each project's four pages take the colours, letters and motifs of its own presentation: an opener, a quick overview with key numbers, the main points with two photos from the project and an insight, and a page of key indicators and findings from the paper. The art gets two pages in the style of leonie-manola-art.com, with the videos from it in `assets/video/`. The rest follows Visualz Magazine: a condensed masthead (Anton), light serif headlines (Newsreader) and small spaced capitals (Red Hat Text). Plain HTML, CSS and JavaScript, nothing to install.

## Edit the content

Everything lives in `js/content.js`:

- `PROJECTS`: the four features. Each has a title, intro, the brief, the story, a quote, an opening photo, four slides and the PDF from `papers/`. Pictures are in `assets/img/projects/<folder>/`.
- `DIVES`: the pictures you can go inside, in order, and the spot the camera flies to.
- `PAGES`: the text on every page. Odd numbers are left-hand pages, even numbers right-hand. Keep the total number even.

After a change, raise the `?v=` number in `index.html` so visitors get the new files.

## Other files

- `js/flipbook.js`: turning and bending the pages, looking closer, the moving text
- `js/dive.js`: going inside the pictures
- `js/play.js`: the pop-up cards, the click ripple, and the things to play with: letters for Juliet, the polyester loop, the shoe timeline, the three stripes, and the cover that follows the mouse
- `css/style.css`: the design

## Preview

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.
