# Lolo

The portfolio of Leonie Manola Liechti, Business Design student at IED Barcelona: six magazines hanging on wire hangers on a clothes rail. Take one off the hanger and it opens alone in a white room, like a piece in a gallery. Every magazine has the same masthead, LOLO in Bodoni Moda, in its own colour, like a stack of fashion issues: No. 00 is about me and my skills, No. 01 to 04 are the four school projects, and No. 05 is the art. Each has a cover, four pages and a back cover that leads to the next issue. Each project's pages take the colours, letters and motifs of its own presentation: an opener, a quick overview, the main points with two photos and an insight, and the key indicators and findings from the paper. The art issue opens with the graffiti leopard on a pink riso poster and has two pages in the style of leonie-manola-art.com, with the videos from it in `assets/video/`. Inside a magazine: pull a corner or drag a page to turn it; click the boxes, quotes, photos and timelines to read them; double-click to look closer. Every issue has its own link, like `/#art`. Plain HTML, CSS and JavaScript, nothing to install.

## Edit the content

Everything lives in `js/content.js`:

- `PROJECTS`: the four features. Each has a title, intro, the brief, the story, a quote, an opening photo, four slides and the PDF from `papers/`. Pictures are in `assets/img/projects/<folder>/`.
- `DIVES`: the pictures you can go inside, in order, and the spot the camera flies to.
- `P`: the pages that aren't project pages (about me, skills, contact, the art).
- `MAGS`: the six magazines in the order they hang: the cover photo, the cover lines and the pages inside. Keep four pages inside each, so every magazine has an even number of pages.

After a change, raise the `?v=` number in `index.html` so visitors get the new files.

## Other files

- `js/shelf.js`: the rail with the hangers, taking a magazine off and putting it back
- `js/flipbook.js`: turning and bending the pages, looking closer, the moving text
- `js/dive.js`: going inside the pictures
- `js/play.js`: the pop-up cards, the click ripple, and the things to play with: letters for Juliet, the polyester loop, the shoe timeline, the three stripes, and the cover that follows the mouse
- `css/style.css`: the design

## Preview

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.
