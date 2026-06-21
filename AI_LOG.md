# AI_LOG.md

## Tools Used

- Codex for scaffolding components, the TMDB fetch logic, and debugging issues I ran into while building.

---

## Best Prompts

### Prompt 1 — Browse grid + search + pagination

```
I've already set up a Next.js project with App Router, TypeScript, 
and Tailwind. Now I need the homepage built out fetch data from TMDB 
using the /discover/movie endpoint for browsing and /search/movie for 
search, both through a fetch wrapper in lib/tmdb.ts, with the API key 
pulled from an env var (TMDB_API_KEY).

Build:
1. MovieCard component (poster via TMDB image CDN at /t/p/w500, title, 
  release_year parsed from release_date, vote_average rounded to 1 decimal)
2. MovieGrid component rendering a responsive grid (CSS grid, 
  2 cols mobile / 3-4 tablet / 5-6 desktop)
3. SearchBar with debounced input (300ms) that switches the grid's data 
  source between discover and search results
4. Pagination using TMDB's page param — Next/Previous buttons only, 
  no infinite scroll/IntersectionObserver. Cap results at 12 per page 
  even though TMDB returns 20, so slice the response array.

Type the TMDB response shapes explicitly, don't use `any`. Keep state 
management to useState/useEffect — no need for Zustand or context here, 
scope doesn't justify it.
```

This was the prompt I used to get the first version of the homepage going. I gave it the exact endpoints and told it not to reach for state libraries I didn't need, because the first time I tried a vaguer prompt it added Zustand for no reason and I had to rip that out.

---

### Prompt 2 — Details view + favorites with localStorage

```
Add a movie details view using an intercepting route at 
app/movie/[id]/page.tsx (or a modal via parallel route if simpler) 
fetching /movie/{id} for full overview, genres, and runtime.

Implement favorites with a custom hook useFavorites() that wraps 
localStorage (key: "favorites", stored as an array of movie IDs), 
exposes addFavorite/removeFavorite/isFavorite, and syncs across 
tabs via the storage event listener. Render a toggle icon (lucide-react 
Heart, filled vs outline) on MovieCard wired to this hook.

No backend, no database this needs to work purely client-side and 
survive a hard refresh.
```

I used this once the grid was working, to add the details page and favorites. I made sure to say "no backend, no database" because earlier in a different chat the AI suggested setting up a JSON server for favorites, which is way more than the assignment needed.

---

### Prompt 3 — Loading/error states + final requirements

```
Add loading and error UX: a skeleton grid component (matching MovieCard 
dimensions) shown during fetch, and conditionally render an error state 
component if the TMDB fetch throws or returns a non-200, and a distinct 
empty-state message if search results.length === 0.

Use a simple isLoading/error/data pattern in the fetch hook — no need 
for React Query given the scope.

Last thing: add a footer to the homepage with this exact string, 
unmodified: "Built for Jeevan - Anuj Karan". Render it as plain text, 
no dynamic interpolation needed.
```

Last one, for the loading/error states and the footer. I pasted the footer text exactly as the assignment wrote it so the AI wouldn't reword it on me, since that's an easy way to fail a spec check without realizing it.

---

## What I Fixed Manually

When I first loaded favorites from localStorage on page load, the app crashed if there was nothing saved yet `JSON.parse(null)` was throwing an error instead of just giving me an empty list. The AI's version didn't handle the case where the key doesn't exist at all on a fresh browser. I added a check before parsing so it falls back to an empty array if there's nothing in storage yet, instead of crashing the whole page on first visit.
