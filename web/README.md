# 42-matcha

Use Node.js 24 and Yarn Classic. Run these commands from the web directory.

```sh
yarn install --frozen-lockfile
yarn serve
```

Open http://localhost:8080 to use the bundled sample data. The development server
and the built client both serve the fixtures from `public/dummy-api`.

Use `yarn lint` to check the client and `yarn build` to compile the production bundle.
The server hosting the bundle must fall back to `index.html` for client routes.
