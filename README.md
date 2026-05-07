# Frontend Mentor - Pomodoro app solution

This is a solution to the [Pomodoro app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/pomodoro-app-KBFnycJ6G).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

---

## Overview

### The challenge

Users should be able to:

- Set a pomodoro timer and short & long break timers
- Customize how long each timer runs for
- See a circular SVG progress bar that updates every second
- Customize the appearance of the app with font and color preferences
- Have settings persisted via `localStorage`

### Screenshot

<table>
  <tr>
    <td width="40%">
      <img src="./screenshots/mobile-375.png" alt="Mobile 375px" width="100%" />
    </td>
    <td width="60%">
      <img src="./screenshots/desktop-1440.png" alt="Desktop 1440px" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center"><em>Mobile (375px)</em></td>
    <td align="center"><em>Desktop (1440px)</em></td>
  </tr>
</table>

### Links

- Solution URL: [GitHub Repository](https://github.com/gusanchefullstack/fsdev-pomodoro-app)
- Live Site URL: [fsdev-pomodoro-app.vercel.app](https://fsdev-pomodoro-app.vercel.app)

---

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (design tokens)
- CSS Modules
- Flexbox
- Mobile-first responsive workflow
- [React 19](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — type safety
- [Vite](https://vitejs.dev/) — build tool & dev server
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) — unit tests
- [Fontsource](https://fontsource.org/) — self-hosted Google Fonts

### What I learned

**SVG circular progress ring** — Using `strokeDasharray` / `strokeDashoffset` to animate a circular ring based on timer progress:

```tsx
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const strokeDashoffset = CIRCUMFERENCE * (1 - progress)
```

**CSS custom properties for theming** — Swapping accent colors and font families at runtime by toggling CSS classes on the root element, no JS-in-CSS needed:

```css
.accent-red   { --color-accent: #f87070; }
.accent-cyan  { --color-accent: #70f3f8; }
.accent-purple { --color-accent: #d881f8; }
```

**Vitest fake timers** — Testing countdown logic without real wall-clock delays:

```ts
vi.useFakeTimers()
act(() => result.current.start())
act(() => vi.advanceTimersByTime(30000))
expect(result.current.progress).toBeCloseTo(0.5, 1)
```

### Continued development

- Add sound/notification when a timer completes
- Implement automatic mode cycling (pomodoro → short break → pomodoro)
- Add session counter (number of completed pomodoros)
- Explore `Web Notifications API` for background alerts

### AI Collaboration

This project was built with [Claude Code](https://claude.ai/claude-code) (Anthropic).

- **Planning**: Used Claude to analyze the Figma design and produce a phased implementation plan across 10 commits
- **Scaffolding**: Generated the Vite + React 19 + TypeScript project structure and CSS design-token file
- **Implementation**: Built all React components, custom hooks (`useTimer`, `useSettings`), and CSS Modules with Claude's assistance
- **Testing**: Claude authored 24 Vitest tests covering timer logic, settings persistence, and component behavior
- **Debugging**: Fixed responsive tab overflow with Space Mono font and resolved TypeScript/Vitest config issues collaboratively

---

## Author

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gustavosanchezgalarza/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/gusanchefullstack)
[![Hashnode](https://img.shields.io/badge/Hashnode-2962FF?style=for-the-badge&logo=hashnode&logoColor=white)](https://hashnode.com/@gusanchedev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/gusanchedev)
[![Bluesky](https://img.shields.io/badge/Bluesky-0285FF?style=for-the-badge&logo=bluesky&logoColor=white)](https://bsky.app/profile/gusanchedev.bsky.social)
[![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-0A0A23?style=for-the-badge&logo=freecodecamp&logoColor=white)](https://www.freecodecamp.org/gusanchedev)
[![Frontend Mentor](https://img.shields.io/badge/Frontend%20Mentor-3F54A3?style=for-the-badge&logo=frontendmentor&logoColor=white)](https://www.frontendmentor.io/profile/gusanchefullstack)
