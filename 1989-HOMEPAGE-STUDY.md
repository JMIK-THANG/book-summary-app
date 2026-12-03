# Study guide: The 1989 homepage redesign

This guide covers commit `7a4b16a`. Start with the **Start reading** button, then trace the category carousel. The project uses React and custom CSS.

## What changed

- The navbar became a floating cream pill with a plum primary button and a compact mobile menu.
- The homepage navbar and hero share one artwork container. The hero keeps its copy, with a plum headline and a display tint on the supplied image.
- The category row uses the five existing categories and an **All books** link. The arrows, fade, and dots respond to the row's scroll position.
- Latest books, popular books, and the final call to action received new layouts. Their data still comes from the existing homepage flow.

## 1. Trace the Start reading button

In [Navbar.jsx](src/components/Navbar/Navbar.jsx), find:

```jsx
<button type="button" className="register-btn" onClick={() => { openRegister(); closeMenu(); }}>
  <span>Start reading</span>
  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
</button>
```

`className` connects the button to [Navbar.css](src/components/Navbar/Navbar.css). `onClick` opens the existing registration dialog and closes the mobile menu. In [App.jsx](src/App/App.jsx), look for `openRegister` to see where the callback comes from.

This smaller CSS example combines the base rule and the homepage color for study:

```css
.register-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 999px;
}

.home-masthead .register-btn {
  background: var(--masthead-plum);
  color: white;
}
```

Read the second selector as “a register button inside the homepage masthead.” The base rule shapes the button. The scoped rule changes its colors on the homepage.

| Tailwind idea | Equivalent plain CSS |
| --- | --- |
| `inline-flex` | `display: inline-flex;` |
| `items-center` | `align-items: center;` |
| `gap-2.5` | `gap: 10px;` on the default spacing scale |
| `rounded-full` | `border-radius: 999px;` for a pill |
| `text-white` | `color: white;` |

## 2. Trace the right arrow

In [HeroSection.jsx](src/components/Home/HeroSection.jsx), `ref={shelfRef}` attaches a React ref to the scrollable list. The right arrow calls `move(1)`, and the left arrow calls `move(-1)`.

```js
const move = (direction) => {
  const shelf = shelfRef.current;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  shelf.scrollBy({
    left: direction * shelf.clientWidth * 0.65,
    behavior: reducedMotion ? "instant" : "smooth",
  });
};
```

If the shelf is 400px wide, `move(1)` asks it to scroll 260px right. The browser stops at the end if less distance remains. After scrolling, the event listener reads three values:

- `scrollWidth`: the full width of the content, including the part offscreen.
- `clientWidth`: the visible width of the shelf.
- `scrollLeft`: how far the shelf has already moved.

For example, if those values are 660, 400, and 260, the remaining distance is zero. React sets `edges.end` to true, the right button becomes disabled, and the right fade disappears. A `ResizeObserver` recalculates when the shelf changes width.

In [HeroSection.css](src/components/Home/HeroSection.css), find `flex-wrap: nowrap`, `overflow-x: auto`, and `scrollbar-width: none`. They keep the items on one row, allow horizontal scrolling, and hide the scrollbar.

## 3. Find the full code

These are all 14 files in the redesign commit. The linked files contain the complete source.

- **Navbar:** [Navbar.jsx](src/components/Navbar/Navbar.jsx) and [Navbar.css](src/components/Navbar/Navbar.css)
- **Hero and carousel:** [HeroSection.jsx](src/components/Home/HeroSection.jsx) and [HeroSection.css](src/components/Home/HeroSection.css)
- **Page assembly:** [App.jsx](src/App/App.jsx), [Home.jsx](src/pages/Home/Home.jsx), and [Home.css](src/pages/Home/Home.css)
- **Latest books:** [LatestBooksSection.jsx](src/components/Home/LatestBooksSection.jsx) and [LatestBooksSection.css](src/components/Home/LatestBooksSection.css)
- **Popular books:** [PopularBooksSection.jsx](src/components/Home/PopularBooksSection.jsx) and [PopularBooksSection.css](src/components/Home/PopularBooksSection.css)
- **Final call to action:** [FinalCTA.jsx](src/components/Home/FinalCTA.jsx) and [FinalCTA.css](src/components/Home/FinalCTA.css)
- **Artwork:** [hero-paper-ribbons.png](src/assets/hero-paper-ribbons.png)

To see the changes line by line in the VS Code terminal, run:

```sh
git show 7a4b16a -- src/components/Navbar
git show 7a4b16a -- src/components/Home/HeroSection.jsx src/components/Home/HeroSection.css
```

## Tomorrow's 30-minute practice

1. **10 minutes:** Find `register-btn` in JSX and CSS. Say out loud what controls the button's appearance and what opens the dialog.
2. **10 minutes:** Trace a right-arrow click through `move(1)`, `scrollBy`, and `edges.end`.
3. **10 minutes:** Temporarily change `0.65` to `0.35` in your local copy. Predict what will happen before testing, then restore the original value.

## Follow-up: The mobile menu

Mobile menu commit: `ec83779` on GitHub `main`.

The original dropdown became an almost full-screen React-controlled native dialog with a close button, dimmed backdrop, and a plum-tinted crop of the homepage artwork. The menu retains the site's existing links and sign-in actions. The intended motion evolved from sliding, to scaling the whole panel, to revealing the artwork outward while the text stays the same size.

In [Navbar.jsx](src/components/Navbar/Navbar.jsx), trace the hamburger click through `menuDialogRef.current`, `dialog.showModal()`, and `dialog.animate()`. The opening animation changes `clipPath` from `circle(0% at 50% 50%)` to `circle(72% at 50% 50%)` over 700 ms. In [Navbar.css](src/components/Navbar/Navbar.css), find `mobile-menu-content-in` for the delayed fade, `mobile-menu-pop-out` for closing, and the reduced-motion rules.

**What we observed:** The local preview appeared as a quick pop-up, but the user confirmed that the bloom animation worked on the live site after the push. The cause of the local preview discrepancy was not verified. If it comes up again, confirm the preview is serving the latest code and inspect `prefers-reduced-motion` and the dialog's running animations in DevTools before changing the timing.
