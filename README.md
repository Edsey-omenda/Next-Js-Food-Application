# NextLevel Food

A recipe site built with Next.js, React and CSS Modules, with no other dependencies.

- Search and filter recipes by ingredient, time, course, cuisine and diet
- Adjust servings, rate meals and keep notes
- Cook mode: one step at a time, with timers, and the screen stays on where the browser allows it
- A weekly planner that turns into one shopping list
- Write, edit and cook from your own recipes
- Community pages (sample content) and cooking guides

It is a demo without accounts or a server. Whatever a visitor saves stays in their own browser.

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

| Where          | What                                                 |
| -------------- | ---------------------------------------------------- |
| `data/`        | Recipes, guides and sample community content         |
| `lib/store.js` | Everything visitors save, kept in their browser      |
| `components/`  | Shared pieces; `ui.module.css` holds the site's look |

To give a drawn recipe a photo, add the picture to `public/images` and set `image` in `data/meals.js`.
