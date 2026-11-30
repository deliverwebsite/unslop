# Example: Brieflet, before and after

Brieflet is a fictional product: it turns a long chat thread, doc or meeting transcript into a short brief whose lines
link to their sources. The same product, built twice.

| Before: what an agent ships by default                   | After: built with the playbook and `DESIGN.md`             |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| ![Purple gradient landing page for Brieflet](before.jpg) | ![Brieflet page built around an unread counter](after.jpg) |
| `unslop lint`: 14 errors, 22 warnings                    | `unslop lint`: no findings                                 |

Open `before.html` and `after.html` in a browser to see both. In the after page, the unread counter drops from 148 to
0 as the brief writes its four lines.

## What changed, and why

1. **A design direction came first.** [`DESIGN.md`](DESIGN.md) was filled in before any markup, using the template
   from `unslop init --design`.
2. **The direction comes from the product's world.** A first attempt picked "editorial" and came out as the tasteful
   default: off-white paper, a serif headline, mono metadata, uppercase labels, a red accent. It passed the linter and
   still looked generated. The fix was a motif users already know: the unread counter and the "new messages" divider.
3. **Every section shows the product working.** A second review found the lower half was paragraphs about the
   product. Now each section is a piece of it: a brief you can open to read its sources, a table of what piled up
   against what you read, and the empty state ("Nothing in #design needs you").
4. **The hero shows the product working.** Not a gradient and a slogan, but a thread of 148 messages becoming four
   lines, with numbers that add up (52 + 38 + 21 + 37 = 148).
5. **One colour with one meaning.** Badge red means "unread" or "needs you"; the main button is ink.
6. **One motion with a job.** The counter explains the product in four seconds. It runs once, holds while you point
   at it, and shows the end state with reduced motion.
7. **Copy a person would write.** "Missed the thread? Read the brief." replaces "Revolutionize your workflow with
   AI-powered synergy".

## How it was reviewed

Each round was screenshotted at 1440 and 390 px and compared with a strong reference page. That caught what code
review missed: sections with no space between them (a CSS specificity bug), a script that never ran from `file://`
(module scripts are blocked there), prices that rendered grey. These became the playbook's "Review by looking" step.

## What the example taught the linter

Running unslop on a real page found gaps, now fixed: vague buttons with an emoji or arrow ("Get Started Free 🚀"),
emoji used as card icons, "LOGO" placeholders, a double-counted gradient text rule, and overused eyebrow labels.
