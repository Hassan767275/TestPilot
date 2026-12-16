FROM node:24.21.0-slim AS build
WORKDIR /app
COPY server/package*.json ./server/
WORKDIR /app/server
RUN npm ci
COPY ./server ./
COPY ./shared /app/shared/
RUN npm run build
FROM node:24.21.0-slim
WORKDIR /app
COPY server/package*.json ./server/
WORKDIR /app/server
RUN npm ci --omit=dev
COPY --from=build /app/server/dist ./dist
CMD [ "node", "./dist/server.js" ]