
FROM oven/bun:alpine AS build

WORKDIR /code
COPY package.json bun.lock bunfig.toml .
RUN bun install --frozen-lockfile
COPY src/ src/
COPY biome.json rsbuild.config.ts tsconfig.json tsr.config.json .
ENV NODE_ENV=production
ARG FIGMA_CLIENT_ID=""
ENV PUBLIC_FIGMA_CLIENT_ID=$FIGMA_CLIENT_ID
RUN test -n "$FIGMA_CLIENT_ID" \
  && test "$PUBLIC_FIGMA_CLIENT_ID" = "$FIGMA_CLIENT_ID" 
RUN bun run build

FROM oven/bun:slim

WORKDIR /code
COPY package.json bun.lock bunfig.toml .
COPY --from=build /code/dist /code/dist
RUN bun install --frozen-lockfile --production

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000/tcp
CMD ["bun", "run", "start"]