# elan UI

React + TypeScript, built with [Vite](https://vite.dev). Needs Node 24.15+.

- `npm start`: dev server on <http://localhost:3000>
- `npm run build`: typecheck and build into `build/`
- `npm test`: run the tests with Vitest
- `npm run lint`: run ESLint

The dev server forwards API calls to `http://elan-api:5050`, the
docker-compose service. To use an API running elsewhere, set `API_URL`:

```
API_URL=http://localhost:5050 npm start
```
