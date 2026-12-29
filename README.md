Want an example? Then click:

https://chinagreenelvis.github.io/Bookmarklets/Bored

# Bookmarklets
A n eventual collection of bookmarklets, maybe. For now...

## Bored

A bookmarklet that randomly selects from a curated list of random website generators and interesting corners of the internet, so you don't have to resort to doomscrolling Reddit and Twitter during your PC usage downtimes.

**Alternative Use:** Bookmark https://chinagreenelvis.github.io/Bookmarklets/Bored if your browser doesn't support the use of a bookmarklet on its homepage/new tab (Chrome), or download index.html and run locally. (See the Customization section below.)

**Installation:** Copy the contents of `bored.js` into the URL field of a new bookmark in your browser. Clicking the bookmark opens a randomly selected website in a new tab.

**Customization:** The bookmarklet retrieves its list of websites from an externally hosted `websites.txt` file, allowing the list to be updated without modifying or reinstalling the bookmarklet. You can change the reference URL to point to your own hosted plain-text file.

Custom lists support:
- One website URL per line.
- URLs with or without `https://` prefixes.
- Blank lines.
- Comments beginning with `#`.

**Compatibility:** The reference file must be accessible as raw text and allow cross-origin requests. Some browser security policies may restrict bookmarklet functionality on certain pages.
