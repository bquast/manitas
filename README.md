# Little Hands

Fourteen small games that teach young children to use the trackpad and the keyboard of a MacBook. One `index.html` file. No dependencies. No build step. All sound is made with Web Audio. Words are spoken with the voices that are on the Mac.

### Trackpad

| Game | Skill |
|------|-------|
| Catch the Star | Move the pointer into a glowing circle and keep it there. The circle gets smaller after each star. |
| Pop Bubbles | Click the bubbles. |
| Wake the Animals | Double-click a sleeping animal. It jumps up and says its sound. |
| Feed the Friends | Press and hold, drag the animal to its food, then release. |
| Magic Paint | Press and hold, then move to paint rainbow lines. The tone goes up and down with the pointer. The space bar makes a clean page. |
| Flashlight | The pointer is a flashlight in a dark garden. Hold the light on a hidden friend to find it. |
| Rocket to the Moon | Slide two fingers up to scroll. The rocket flies to the moon. |
| Balloon Pop | Pinch: spread two fingers apart to blow up the balloon until it pops. |

### Keyboard

| Game | Skill |
|------|-------|
| Big Letters | Press any key. A big letter shows with a word and a picture. The Mac says the letter. |
| Find the Key | A letter shows on a MacBook keyboard. Find the key and press it. |
| Spell a Word | Type a short word (CAT, DOG, SUN, ...) one letter at a time. The next key glows on the keyboard. |
| Piano | Keys A to ' are the white keys, W E T Y U O P are the black keys. Press the gold keys to play "Twinkle Twinkle". |
| Frog Hop | Use the arrow keys to hop the frog over the lily pads to the fly. |
| Bunny Jump | Press the space bar to jump over logs. The space bar glows when it is time to jump. |

Most games give music, a star shower and a "Yay!" after every few successes.

### Your own words

Add `?words=` to the address to use your own words in Spell a Word, for example:

    https://<user>.github.io/<repo>/?words=sam,mama,papa

## Deploy (GitHub Pages classic)

1. Push this folder to a repo on branch `master`.
2. Go to **Settings → Pages**. Set **Source** to *Deploy from a branch*, branch `master`, folder `/ (root)`.

## Tips for parents

- Click ⛶ to go full screen. Then the child cannot easily click browser tabs. (Cmd+Q and Cmd+W still work. The page cannot block them.)
- **System Settings → Trackpad → Tap to click** makes clicking easier for small hands.
- Dragging is hard for small children. To make it easier, turn on three-finger drag: **System Settings → Accessibility → Pointer Control → Trackpad Options → Dragging style**.
- The two-finger swipe-back gesture is blocked in the page, so a game does not close by accident.
- The keyboard map in "Find the Key" uses the US layout.
