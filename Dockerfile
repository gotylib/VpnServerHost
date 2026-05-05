# syntax=docker/dockerfile:1
#
# Прод (без Swagger, без devDependencies):
#   docker build -t vpn-server:prod .
#
# Dev (Swagger + devDependencies, NODE_ENV=development):
#   docker build -t vpn-server:dev --build-arg IMAGE_VARIANT=development .

ARG NODE_VERSION=22
ARG IMAGE_VARIANT=production

FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:${NODE_VERSION}-alpine AS production
ARG NODE_VERSION
ARG IMAGE_VARIANT
WORKDIR /app

ENV NODE_ENV=${IMAGE_VARIANT}

COPY package.json package-lock.json ./

RUN if [ "$IMAGE_VARIANT" = "development" ]; then \
      npm ci && npm cache clean --force; \
    else \
      npm ci --omit=dev && npm cache clean --force; \
    fi

COPY --from=build /app/dist ./dist
RUN chown -R node:node /app
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
