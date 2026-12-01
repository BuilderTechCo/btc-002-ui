FROM node:26-alpine AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install --global "$(node --print "require('./package.json').packageManager")"
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build:storybook

FROM nginx:alpine AS runtime

COPY --from=builder /app/storybook-static /usr/share/nginx/html

EXPOSE 80
