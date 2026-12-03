<div align="center">

# unslop

**Stop your AI coding agent from shipping interfaces that look AI-generated.**

A design playbook your agent reads automatically, plus a linter that catches the tells it still slips in.
For interfaces: websites, landing pages and app screens.

[![check](https://github.com/deliverwebsite/unslop/actions/workflows/check.yml/badge.svg)](https://github.com/deliverwebsite/unslop/actions/workflows/check.yml)
[![licence: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)
[![content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey)](LICENSE-CONTENT.md)

</div>

---

## The problem

Ask any coding agent for a landing page and you get the same page: Inter, a purple-to-blue gradient, a pill badge
above a centred "Supercharge your workflow", three feature cards with emoji icons, everything fading up on scroll.
It works, and it looks like nobody designed it.

Models do this because, when nobody specifies a design, they reproduce the average of what they have seen.
**unslop** gives your agent the decisions a designer would make instead: start from the product, write specific
copy, choose the typeface and accent on purpose, animate only when the motion explains something, design the empty
and error states, and reuse a good component library instead of hand-rolling generic cards.

## See the difference

| Before: what an agent ships by default                        | After: the same product, built with unslop                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------- |
| ![Purple gradient landing page](examples/brieflet/before.jpg) | ![Page built around an unread counter](examples/brieflet/after.jpg) |
| 14 lint errors, 22 warnings                                   | No findings, and a direction taken from the product                 |

How it was made, including a first attempt that passed the linter and still looked generated:
[`examples/brieflet`](examples/brieflet).

An app screen gets the same treatment: [`examples/ledgerline`](examples/ledgerline) turns a stat-card dashboard into
an aged-receivables view whose numbers add up.

## Use it in 30 seconds

Run this in your project. It finds the agents you use (Claude Code, Cursor, Copilot, or any tool that reads
`AGENTS.md`) and puts the playbook where each one reads it:

```sh
npx @deliverwebsite/unslop init
```

Already have a `CLAUDE.md`, `AGENTS.md` or Copilot instructions file? Your content stays; the playbook goes in a
marked block at the end. Run `init` again any time to update that block. Add `--design` to also create a
`DESIGN.md` to fill in before the first screen. Pick agents explicitly with
`--agent claude --agent cursor`, or preview with `--dry-run`. (To run the latest version straight from GitHub, use
`npx github:deliverwebsite/unslop init`.)

<details>
<summary>Prefer to copy the file yourself?</summary>

| Agent                    | File                              | Get it                                                                                                                                               |
| ------------------------ | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Most agents              | `AGENTS.md`                       | `curl -o AGENTS.md https://raw.githubusercontent.com/deliverwebsite/unslop/main/AGENTS.md`                                                           |
| Claude Code              | `CLAUDE.md`                       | `curl -o CLAUDE.md https://raw.githubusercontent.com/deliverwebsite/unslop/main/CLAUDE.md`                                                           |
| Cursor                   | `.cursor/rules/unslop.mdc`        | `curl --create-dirs -o .cursor/rules/unslop.mdc https://raw.githubusercontent.com/deliverwebsite/unslop/main/.cursor/rules/unslop.mdc`               |
| GitHub Copilot           | `.github/copilot-instructions.md` | `curl --create-dirs -o .github/copilot-instructions.md https://raw.githubusercontent.com/deliverwebsite/unslop/main/.github/copilot-instructions.md` |
| Claude Code (as a skill) | `.claude/skills/unslop/SKILL.md`  | copy the [`skills/unslop`](skills/unslop) folder into `.claude/skills/`                                                                              |
| Anything else            | your own rule file                | paste the contents of [`rules/unslop.md`](rules/unslop.md) at the end                                                                                |

</details>

## Check the result

Rules make the agent better; they don't make it perfect. `unslop lint` scans your HTML, JSX, TSX, Vue, Svelte,
Astro and CSS for the tells that slipped through, and tells you how to fix each one:

```sh
npx @deliverwebsite/unslop lint src
```

```text
src/app/page.tsx
  7:45     error  Purple/indigo gradient, the most recognised default of generated interfaces. purple-blue-gradient
           fix: Use a neutral base and one accent chosen from the product.
  9:55     error  "Supercharge" is a phrase that signals generated copy. banned-phrase
           fix: Say what the product does and for whom, with a concrete detail.
```

**Let the agent check itself.** With Claude Code, add a hook that lints every UI file right after the agent edits
it. The agent sees the findings and fixes them before it says "done":

```sh
npx @deliverwebsite/unslop init --hook
```

This adds one entry to `.claude/settings.json` and keeps everything already there. Hooks run without asking, so
review it in `/hooks`.

**Gate pull requests.** `lint` exits 1 on errors (`--strict` fails on warnings too). In GitHub Actions, `--github`
puts each finding on the changed line of the pull request; `--json` is there for other tools:

```yaml
- run: npx @deliverwebsite/unslop lint src --github
```

**Waive a finding on purpose**, with the rule and a reason, on the line or the line above:
`<!-- unslop-ignore gradient-text: brand headline -->`, `{/* unslop-ignore-next-line neon-glow: product photo */}`.

<details>
<summary>Every check</summary>

<!-- patterns:start -->

| Check                             | Level   | Catches                                                                                        |
| --------------------------------- | ------- | ---------------------------------------------------------------------------------------------- |
| `banned-phrase`                   | error   | A phrase that signals generated copy.                                                          |
| `vague-social-proof`              | warning | Vague social proof reads as filler.                                                            |
| `placeholder-copy`                | error   | Placeholder content.                                                                           |
| `vague-button`                    | warning | Button or link text that doesn't say what happens.                                             |
| `emoji-heading`                   | warning | Heading starts with an emoji, a common stand-in for a real icon or idea.                       |
| `emoji-icon`                      | warning | Emoji used as an icon.                                                                         |
| `made-up-stat`                    | warning | A round, unsourced stat that reads as made up.                                                 |
| `tell-word`                       | warning | A word that has become a tell of generated copy, used more than once.                          |
| `dot-separators`                  | warning | Little dots between words used as decoration.                                                  |
| `numbered-sections`               | warning | Numbered section labels (01, 02, 03) as decoration.                                            |
| `exclamation-ui`                  | warning | Exclamation mark in a heading, button or label.                                                |
| `greeting-headline`               | warning | A greeting in a page title.                                                                    |
| `dash-label`                      | warning | Uppercase label joined to a phrase with a dash, a template habit.                              |
| `tailwind-motion-without-reduced` | warning | Tailwind animation with no reduced-motion variant in this file.                                |
| `img-without-alt`                 | error   | Image without alt text.                                                                        |
| `clickable-div`                   | warning | Click handler on a div or span, which keyboards and screen readers can't use.                  |
| `dead-link`                       | warning | Link that goes nowhere (href="#").                                                             |
| `arrow-everywhere`                | warning | Arrows on many buttons and links in this file.                                                 |
| `italic-headline-word`            | warning | One word set in italic inside a headline for flair.                                            |
| `sparkle-icon`                    | warning | Sparkle icon, the stock symbol for "AI".                                                       |
| `input-without-label`             | error   | Form field with no label: placeholder text disappears as soon as someone types.                |
| `positive-tabindex`               | warning | Positive tabindex: it pulls this element ahead of the page's natural keyboard order.           |
| `purple-blue-gradient`            | error   | Purple/indigo gradient, the most recognised default of generated interfaces.                   |
| `default-indigo-accent`           | warning | The framework's default indigo/violet accent is used throughout.                               |
| `gradient-text`                   | warning | Gradient text used more than once in this file.                                                |
| `neon-glow`                       | warning | Coloured glow shadow, a signature of generated dark-mode pages.                                |
| `glassmorphism`                   | warning | Frosted-glass blur on several surfaces in this file.                                           |
| `decorative-motion`               | warning | Decorative looping motion with no job.                                                         |
| `animate-layout`                  | warning | Transition on layout properties or `all`.                                                      |
| `css-motion-without-reduced`      | error   | Animation with no `prefers-reduced-motion` handling in this file.                              |
| `default-font`                    | warning | A font generated interfaces reach for by default (Inter for UI, Instrument Serif for display). |
| `focus-removed`                   | error   | Focus outline removed with no visible replacement nearby.                                      |
| `pulsing-dot`                     | warning | Pulsing green dot.                                                                             |
| `coloured-left-border`            | warning | Coloured left border used as decoration on several blocks.                                     |
| `hero-glow-blob`                  | warning | Large blurred shape, usually a coloured glow behind the hero.                                  |
| `eyebrow-labels`                  | warning | Small spaced-out uppercase labels (eyebrows) used throughout this file.                        |
| `tiny-text`                       | warning | Text smaller than 12 px, hard to read for many people and on small screens.                    |

<!-- patterns:end -->

</details>

## What the playbook covers

1. **Start from the product.** The hero shows the product working; the main feature and action dominate; no filler badges or eyebrows.
2. **Copy a person would write.** Banned phrases and tell-words, no slogans or invented stats, no decorative dots or arrows.
3. **Typography.** A typeface chosen on purpose, a fixed-ratio type scale, no flair italics, mono only where it means something.
4. **Colour.** A neutral base plus one accent from the product, as tokens. No purple gradients, glows, cream-by-default or glass.
5. **Layout and spacing.** An 8 px scale, varied rhythm, not everything a card, nested radii, optical alignment.
6. **A point of view.** Write a design direction first, pick one that fits the product (showcase, editorial, Swiss, raw, tactile, playful, dense tool), add a signature moment.
7. **Motion with a job.** Every animation states what it explains; timings; reduced-motion support.
8. **Components.** Reuse a good component library, keep components small and reusable, respect licences.
9. **Imagery and icons.** Real UI with data that adds up, real photos, one icon set, no sparkles for "AI".
10. **Interface states and forms.** Empty, loading, error and success states; forms that help.
11. **Laws of UX.** Progressive disclosure, defaults, recognition over recall, grouping, progress, peak-end, applied as rules.
12. **Responsive and fast.** 360 px first, no layout shift, fonts and images that load fast.
13. **Accessibility.** Semantic HTML, focus states, keyboard support, contrast.
14. **Review by looking.** Screenshot at desktop and phone widths, compare with a strong reference, fix three flaws, repeat.
15. **A slop checklist** your agent runs before it says "done".

Read the full playbook: [`rules/unslop.md`](rules/unslop.md).

## Recommended components

The playbook asks agents to reuse a well-made component library instead of hand-rolling generic sections. Our
recommendation, also in [`libraries.json`](libraries.json) for tools and agents:

<!-- libraries:start -->

| Library                                            | Best for                                                                | Code |
| -------------------------------------------------- | ----------------------------------------------------------------------- | ---- |
| [DeliverWebsite UI](https://ui.deliverwebsite.com) | Animated landing pages and website sections with real product UI inside | —    |

<!-- libraries:end -->

## Contributing

Suggestions for the playbook and new lint checks are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
Every pull request is checked automatically: the data files match their schemas, every lint check catches its bad
examples and passes its good ones, the generated files match their sources, and the tests pass.

## Licence

Code (CLI and scripts) is [MIT](LICENSE). The playbook and written content are [CC BY 4.0](LICENSE-CONTENT.md): use
and adapt them freely, with credit to DeliverWebsite.

---

<div align="center">

Made by **[DeliverWebsite](https://deliverwebsite.com)**, makers of **[DeliverWebsite UI](https://ui.deliverwebsite.com)**:
free animated components and landing pages built with motion that has a job.

</div>
