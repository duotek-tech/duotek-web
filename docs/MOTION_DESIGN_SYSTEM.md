# Motion design system

The site uses CSS transitions for controls and GSAP/ScrollTrigger for viewport reveals, image masks, staggered editorial lists and the six-step process line. Motion supports narrative hierarchy and remains secondary to readable content.

- Feedback transitions: roughly 150–220ms.
- Standard controls: roughly 250–350ms.
- Content reveals: roughly 450–700ms.
- Image masks: roughly 650–900ms.
- Staggers: roughly 60–100ms.

The motion module loads on the client, reverts its GSAP context on cleanup, respects `prefers-reduced-motion`, and does not pin sections or hijack scrolling. Mobile transforms are simpler. Essential content remains in the static HTML.
