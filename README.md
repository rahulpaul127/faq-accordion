# Frontend Mentor - FAQ accordion

This is a solution to the [FAQ accordion challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz).

## Table of contents

- [Overview](#overview)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

---

## Overview

### Screenshot

| ![Desktop design](./design/desktop-design.jpg) | ![Mobile design](./design/mobile-design.jpg) |
| :--: | :--: |
| Desktop | Mobile |

### Links

- Solution URL: [Frontend Mentor](https://www.frontendmentor.io/solutions/faq-accordion-UgHmvNLJQv)
- Live Site URL: [GitHub Pages](https://rahulpaul127.github.io/faq-accordion/)

---

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Flexbox
- Mobile-first responsive workflow
- Vanilla JavaScript for DOM manipulation

### What I learned

- **Event Delegation**: Implementing a single event listener on the parent container (`.faq-list`) to handle clicks for all accordion items, improving performance and code maintainability.
- **Accessibility (a11y)**: Enhancing the user experience by dynamically updating `aria-expanded` attributes on the buttons to inform screen readers of the accordion's state.
- **CSS Transitions**: Animating the accordion's opening and closing smoothly using the `max-height` property along with `overflow: hidden`.
- **Dynamic DOM Updates**: Swapping out the plus and minus icon images depending on whether the FAQ item is active or not.

### Continued development

- Add the final deployed links after publishing the project.
- Further refine keyboard navigation to ensure smooth tabbing and enter/space key interactions for opening and closing items.
- Explore adding more complex animations using CSS `@keyframes` for the icon transitions.

## Author

- Frontend Mentor - [@rahulpaul127](https://www.frontendmentor.io/profile/rahulpaul127)
- Twitter - [@rahulpaul127](https://x.com/rahulpaul127)
