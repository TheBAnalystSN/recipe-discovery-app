
---

# PART 10 — REFLECTION.md

```md
## Reflection

## Reflection

The most challenging part of this project was working with external API data and making sure the correct information loaded when navigating between different pages. Managing loading states, handling empty results, and making sure the UI updated correctly required careful use of useState and useEffect.

During the course, we did not spend dedicated time learning custom hooks, as that topic was skipped or briefly mentioned without hands-on practice. Because of this, I approached the requirement cautiously and treated custom hooks as a simple way to organize repeated logic rather than as an advanced concept.

To work around this, I created very basic helper hooks that reuse patterns already taught in class, such as useState and useEffect. For example, the data fetching hook simply moves the same fetch logic I would normally write inside a component into a separate file so it can be reused. No new React concepts were introduced beyond what was already covered.

Another design decision was using the Context API to manage favorite recipes globally. This helped avoid passing props through multiple components and made the favorites feature easier to manage across pages. Storing favorites in localStorage ensured the data persisted even after refreshing the browser.
