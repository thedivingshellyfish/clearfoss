// ClearFOSS :: subnav.js -- marks the part of the page now in view in the part menu
// (AI prompt, Badge, Check), so readers always see where they are.
const links = [...document.querySelectorAll(".subnav a")];
const parts = links.map((link) => document.querySelector(link.hash));

// The part whose top has passed the middle of the screen last is the one in view.
function partInView() {
  const middle = innerHeight / 2;
  const passed = parts.filter((part) => part.getBoundingClientRect().top < middle);
  return passed.at(-1) ?? parts[0];
}

// Mark the link of that part; aria-current also tells screen readers (WCAG 1.3.1).
function markCurrent() {
  const current = partInView();
  for (const link of links) {
    if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

addEventListener("scroll", markCurrent, { passive: true });
markCurrent();
