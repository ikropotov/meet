FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# The background images are Git LFS files. If the clone has only the LFS pointers, get the real files.
RUN for f in public/background-images/*.jpg; do \
      if head -c 7 "$f" | grep -q version; then \
        wget -qO "$f" "https://media.githubusercontent.com/media/livekit-examples/meet/main/$f"; \
      fi; \
    done
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app ./
USER node
EXPOSE 3000
CMD ["node_modules/.bin/next", "start", "-H", "127.0.0.1", "-p", "3000"]
