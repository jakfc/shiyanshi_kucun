# 构建阶段
FROM node:18-alpine AS build
WORKDIR /app

# 安装依赖
COPY package*.json ./
RUN npm ci

# 复制代码并构建
COPY . .
RUN npm run build

# 运行阶段
FROM node:18-alpine
WORKDIR /app

# 复制构建产物和package.json
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./
COPY --from=build /app/node_modules ./node_modules

# 创建数据目录（用于SQLite数据库）
RUN mkdir -p /app/data

# 暴露端口
EXPOSE 3001

# 启动应用
CMD ["npm", "run", "serve"]
