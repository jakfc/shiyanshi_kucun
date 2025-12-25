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
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80

# 启动nginx
CMD ["nginx", "-g", "daemon off;"]
