FROM oven/bun:latest
ENV NODE_ENV=production
ARG NPM_TOKEN
ARG DATE
WORKDIR /usr/src/app
COPY ["package.json", "./"]
COPY [".npmrc", "./"]
RUN bun install
COPY . .
EXPOSE 3000
RUN bun run build
RUN cp ./data/db.sqlite ./data/db-${DATE}.sqlite
RUN bun run force-push
CMD ["bun", "start"]
