MP-340 PORTFOLIO WEBSITE
========================

A one-page website for the MP-340 magnetic fastener-sorting robot. No installs,
no internet needed to view it (fonts load from Google when online).


1. OPEN IT
----------
Unzip the folder, then double-click index.html. It opens in any browser
(Chrome, Edge, Safari, Firefox). Keep all the files together in one folder.


2. WHAT'S IN THE FOLDER
-----------------------
  index.html   the page: layout, styling and code. You rarely need to touch it.
  content.js   ALL the words, numbers, captions and image names. Edit this one.
  images/      every picture, plus demo-loop.mp4 (the looping video at the top).
  README.txt   this file.


3. CHANGE THE TEXT
------------------
1. Open content.js in a text editor. Best: VS Code (free). Also fine: Notepad
   (Windows) or TextEdit in plain-text mode (Mac).
2. Find the words you want to change and edit them between the "quotes".
3. Save, then refresh the browser tab (F5 / Cmd+R).

How content.js is laid out:
  meta       the top of the page: title, tagline, tags, video, stat boxes, links
  sections   one block per section, in page order. Each can have:
     kicker    the small label, e.g. "03 · Mechanical design"
     title     the big headline (leave as "" for no headline)
     intro     a paragraph
     stats     big number boxes:      { "value": "~10 s", "label": "per part" }
     cards     small boxes in a row:  { "title": "...", "text": "...", "image": "images/x.jpg" }
     table     { "head": [column names], "rows": [[cell, cell], ...] }
     images    pictures:              { "src": "images/x.jpg", "caption": "..." }
     lists     bullet lists:          { "heading": "...", "items": ["...", "..."] }
     callouts  black boxes:           { "label": "...", "text": "..." }
     subsections  a small heading with its own pictures, at the end of the
               section: { "heading": "...", "images": [ {...}, {...} ] }

Rules so nothing breaks:
  - Keep the quotes around every piece of text.
  - Items in a list are separated by commas, but NO comma after the last one.
  - To use a " inside text, write \"
  - If the page goes blank after an edit, you broke a quote or comma. Undo
    (Ctrl+Z) or paste content.js into https://jsonlint.com (without the first
    "window.PORTFOLIO =" line and the final ;) to find the mistake.

To ADD a section: copy a whole { ... } block in "sections", paste it after
another one (with a comma between them), and change its "id" to a new single
word. It appears in the top menu automatically.
To REMOVE a section: delete its whole { ... } block and the comma before it.


4. CHANGE A PICTURE OR THE VIDEO
--------------------------------
Easiest: put a new picture in images/ with the SAME file name as the old one.
Or: add a new file to images/ and change its name in content.js.
The looping top video is "heroVideo" in meta (an .mp4). "heroImage" shows while
it loads. Delete the heroVideo line to show a still photo instead.
Keep images under ~1 MB (1600 px wide is plenty) so the page loads fast.


5. CHANGE COLOURS, FONTS OR LAYOUT
----------------------------------
Open index.html. Near the top, inside <style>, the :root block holds the
colours (--black, --white, greys). Change the hex codes there. Fonts are
Inter and JetBrains Mono from Google Fonts (the <link> line under </style>).
The photos are shown black and white by "filter:grayscale(1)"; remove that
to show them in colour.


6. PUT IT ONLINE (free)
-----------------------
  Netlify Drop:  go to app.netlify.com/drop and drag the whole folder in.
                 You get a public link in seconds.
  GitHub Pages:  make a public repository, upload the folder's files, then
                 Settings > Pages > Deploy from branch > main.

Note: the "Edit page" button only appears on the Claude-hosted version.
In this offline copy, edit content.js as described above.
