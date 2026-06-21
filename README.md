# Movie Finder

A simple movie finder built with Next.js and the TMDB API.

You can search movies, browse popular movies, open movie details, and save favorites in your browser.

## How To Run Locally

1. Install the packages:

```sh
npm install
```

2. Create a `.env` file:

```sh
cp .env.example .env
```

If you are using PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Open `.env` and add your TMDB token:

```env
TMDB_ACCESS_TOKEN=your_tmdb_read_access_token
```

You can also use a TMDB v3 API key instead:

```env
TMDB_API_KEY=your_tmdb_v3_api_key
```

4. Start the app:

```sh
npm run dev
```

5. Open this URL in your browser:

```text
http://localhost:3000
```

## Commands

```sh
npm run dev
```
Run the app locally.

```sh
npm run build
```
Build the app.

```sh
npm run start
```
Run the built app.

```sh
npm run lint
```
Check code with ESLint.

## Notes

- You need a TMDB API token or key for movie data.
- Favorites are saved only in your browser.
- The movie grid shows 12 movies per page with Previous and Next buttons.
