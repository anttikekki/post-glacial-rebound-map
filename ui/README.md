# Mannousu.info UI

Web page and map UI for [maannousu.info](https://maannousu.info/) site.

![maannousu.info screenshot](./static/images/favicons/favicon-original.png "maannousu.info screenshot")

## Tech

Site:

- [OpenLayers](https://openlayers.org/)
- [Bootstrap 5](https://getbootstrap.com/)

Dev:

- [Typescript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)

## Requirements

Node.js 22.12+

## Commands

```bash
# Start Vite dev server in development mode
# Uses local ui/cog-dev-server as fake worker map API
npm run start:dev:fake-local-worker

# Start Vite dev server in development mode
# Uses local worker map API from Clouflare wrangler dev mode
npm run start:dev:local-worker

# Start Vite dev server in production mode
# Uses production maannousu.info as map API
npm run start:prod:remote-worker

# Build project to public for cloud deployment
npm run build

```
