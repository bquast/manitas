# Manitas (Little Hands)

Fourteen small games that teach young children to use the trackpad and the keyboard of a MacBook. All text and speech are in Spanish (es-MX voice when the Mac has one, for example Paulina). One `index.html` file. No dependencies. No build step. All sound is made with Web Audio. Words are spoken with the voices that are on the Mac.

### Trackpad

| Game | Skill |
|------|-------|
| Catch the Star | Move the pointer into a glowing circle and keep it there. The circle gets smaller after each star. |
| Pop Bubbles | Click the bubbles. |
| Wake the Animals | Double-click a sleeping animal. It jumps up and says its sound. |
| Feed the Friends | Press and hold, drag the animal to its food, then release. |
| Magic Paint | Press and hold, then move to paint rainbow lines. The tone goes up and down with the pointer. To clear the page, hold the 🧽 button in the corner for 1.5 s (keys only change the brush colour). |
| Flashlight | The pointer is a flashlight in a dark garden. Hold the light on a hidden friend to find it. |
| Rocket to the Moon | Slide two fingers up to scroll. The rocket flies to the moon. |
| Balloon Pop | Pinch: spread two fingers apart to blow up the balloon until it pops. |

### Keyboard

| Game | Skill |
|------|-------|
| Big Letters | Press any key. A big letter shows with a Spanish word and a picture (also Ñ). The Mac says the letter and the word. |
| Find the Key (Busca la tecla) | A letter shows on a map of the MacBook keyboard. The map is 95% of the screen width, so on a 13" MacBook Air each key on screen is right above the real key. Big arrows point down from the key to the real keyboard. A wrong key shows a curved arrow to the right key. |
| Spell a Word | Type a short word (CAT, DOG, SUN, ...) one letter at a time. The next key glows on the keyboard. |
| Piano | Easy mode (default): one row of white keys only, A to ' or Z to / (the button next to 🏠 changes the row). Advanced mode (🎓 button): black keys on the row above, and a small keyboard map. 9 songs, all in C major so they need white keys only: Do re mi, Estrellita, Los pollitos, Arroz con leche, Cumpleaños feliz, Martinillo, La araña pequeñita, El viejo MacDonald, Campanas de Belén. ▶ plays the song first. The next key is gold with a bouncing arrow. The page remembers row, mode and song.Each song paints a glowing picture: every correct note adds the next brush strokes, and at the end the full picture grows big with a fanfare (rainbow, star, chick, rice bowl, cake, bell, spider, cow, Christmas tree). |
| Frog Hop | Use the arrow keys to hop the frog over the lily pads to the fly. |
| Bunny Jump | Press the space bar to jump over logs. The space bar glows when it is time to jump. |

Most games give music, a star shower and a "Yay!" after every few successes.

### Your own words

Add `?words=` to the address to use your own words in Spell a Word, for example:

    https://<user>.github.io/<repo>/?words=sam,mama,papa

## Deploy (GitHub Pages classic)

1. Push this folder to a repo on branch `master`.
2. Go to **Settings → Pages**. Set **Source** to *Deploy from a branch*, branch `master`, folder `/ (root)`.

## Install as an app (PWA)

The site is an installable web app. After the first visit it also works offline.

- **iPad / iPhone:** open the site in Safari, tap Share (□↑), then **Add to Home Screen**. Keep **Open as Web App** on. Manitas then opens full screen from its own icon. To lock the iPad to it, use Guided Access (Settings > Accessibility > Guided Access, then triple-click the top button).
- **Mac, Safari:** File > **Add to Dock**.
- **Mac, Chrome:** click the install icon at the right of the address bar (or ⋮ > Cast, save and share > **Install page as app**).
- **Android, Chrome:** ⋮ > **Add to Home screen** > Install.

Files for this: `manifest.webmanifest`, `sw.js` (offline cache), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`. A service worker needs https, so install from GitHub Pages (or localhost), not from a file.

After you push a new version, the installed app gets it at the next start when it is online. If you add a file, add it to `FILES` in `sw.js` and change `V`.

## Tips for parents

- Click ⛶ for game mode: full screen, and the pointer is locked inside the page, so it cannot reach the top edge (Chrome's exit bar, menu bar), the Dock or hot corners. In Chrome you must **press and hold Esc** to leave full screen. The ⛶ button hides in game mode. (Cmd+Q and Cmd+W still work. The page cannot block them.)
- macOS gestures (4-finger swipe between spaces, Mission Control, Notification Center) are not visible to a web page. Turn them off in **System Settings → Trackpad → More Gestures**. Tip: make a separate macOS user for the kids; trackpad settings are per user.
- **System Settings → Trackpad → Tap to click** makes clicking easier for small hands.
- Dragging is hard for small children. To make it easier, turn on three-finger drag: **System Settings → Accessibility → Pointer Control → Trackpad Options → Dragging style**.
- The two-finger swipe-back gesture is blocked in the page, so a game does not close by accident.
- The keyboard maps use the US layout. Spell a Word uses no words with accents or Ñ.
- For Find the Key, use full screen (⛶) so the map lines up with the real keys.

## iPad and iPhone

The page works with touch. When a finger touches the screen, the games change:

- Catch the Star and Flashlight follow the finger.
- Rocket to the Moon: swipe a finger up. Balloon Pop: pinch with two fingers.
- Big Letters, Find the Key and Spell a Word show a keyboard to tap. Frog Hop has arrow buttons to tap. Bunny Jump: tap the screen to jump.
- On a phone, sizes are smaller and some games change their layout. Turn the phone sideways for the piano and the keyboard games.

Tips:

- **Guided Access** keeps the child inside one app (no home swipe, no notifications): Settings → Accessibility → Guided Access. Start it with a triple-click on the side (or top) button.
- **Add to Home Screen** (Safari → Share) opens the page without the Safari bars.
- Sound plays also when the iPhone is on silent (Safari 16.4 and later).

## Adding a song

Add an entry to `SONGS` in `index.html`: an emoji, a name and the notes as `[midi, beats]` pairs (60 = C4). Use white keys only (C major) and give `base`, the note of the leftmost key; the notes must fit in the 10 white keys from `base`. Use only public-domain (traditional) melodies. Set `d` to a picture in `ART` (strokes in a 160 × 100 box), or add a new one.
