*Hey there – I’m Jean-Baptiste, just another developer doing weird things with code. All my projects live on [jterrazz.com](https://jterrazz.com) – complete with backstories and lessons learned. Feel free to poke around – you might just find something useful!*

ℹ️ **This project is no longer maintained. It is kept here for archival purposes only.**

# 42 Matcha

Meet and chat with amazing people in your area with this open source web app.

*This application was made for learning purposes at the 42 Paris School.*

## Research notes

```
### Requirements
- `docker`

Start the app
cd api && docker compose up

### Development environment
Use Node.js 24 and Yarn Classic. The API uses MongoDB 8 for local development.

# /web
yarn # Install dependencies
yarn serve # Start the Vite development server
yarn lint # Check client source files

## Implementation

### Client
The client is a web app rendered with VueJS.

We manage the app state with `VueX`, `vue-router` to simulate the routes, `axios` for the external API calls. We use the `bootstrap` library combined with custom `scss` files for styling the app.

### Server
The [API Documentation is available here](https://stoplight.io/p/docs/gh/jterrazz/42-matcha).
```
