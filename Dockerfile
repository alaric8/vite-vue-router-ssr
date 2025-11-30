# -----------------------------
# 1) Build Stage
# -----------------------------
FROM node:22-alpine AS build

WORKDIR /app

# 安装 pnpm
RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build


# -----------------------------
# 2) Production Stage
# -----------------------------
FROM node:22-alpine

WORKDIR /app

RUN corepack enable

# 只装 prod 依赖
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile
ENV NODE_ENV=production
# 拷贝构建产物与 server.js
COPY --from=build /app/dist ./dist
COPY --from=build /app/server.js ./server.js

EXPOSE 5174

CMD ["node", "server.js"]
