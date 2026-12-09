# Portfolio Winnza : une image, le site SvelteKit rendu par le serveur.
FROM node:26.14.0-trixie-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run check && npm run build && npm prune --omit=dev

FROM node:26.14.0-trixie-slim
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/build build
COPY --from=build /app/node_modules node_modules
USER node
EXPOSE 3000
CMD ["node", "build"]
