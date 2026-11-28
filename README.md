# elimssmile.dev

My portfolio: Discord Profile Editor, SCP:SL Admin Tools, a school admissions app I built in a team of three, and my Polish translations.

One static page: `index.html` and `styles.css`, plus a few lines of JavaScript that play the video loops only while they are on screen, with a pause button. No framework, no build step.

## Run it locally

```sh
python -m http.server 5190 --bind 127.0.0.1
```

Open <http://127.0.0.1:5190/>.

## Files

```text
index.html            Content, SEO metadata and structured data
styles.css            Layout, responsive rules and motion
main.js               Video loops and their pause buttons
card.html             My Discord profile, cut out of Discord Profile Editor's render
card/                 Fonts and images the profile card uses
work/                 Screenshots (16:10 WebP) and video loops (AV1 WebM, H.264 MP4 fallback)
avatar.png            Profile picture
og.jpg                Social preview, 1200 by 630 pixels
favicon.png           Site icon, my profile picture
apple-touch-icon.png  Icon for iOS home screens
robots.txt            Crawler instructions
sitemap.xml           Canonical page URL
CNAME                 GitHub Pages custom domain
```

## Notes

- Screenshots and loops in `work/` are real captures of my tools at 1600 by 1000. Screenshots are scaled to 1280 by 800, loops keep the full size.
- `card.html` is generated: Discord Profile Editor renders my popout, then only the CSS rules that match it are kept.
- The card reads my live presence from [Lanyard](https://github.com/Phineas/lanyard) (status, custom status, avatar, decoration). When Lanyard has nothing, it shows Offline.

## Hosting

GitHub Pages with the custom domain `elimssmile.dev`.

Screenshots show third-party artwork and game assets that belong to their owners.
