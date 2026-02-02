# Use Node.js 22 as base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# 安装pnpm
RUN npm install -g pnpm

# 将项目的 package.json 和 pnpm-lock.yaml 拷贝到容器中
COPY package.json pnpm-lock.yaml ./
# Install dependencies
RUN npm config set registry https://registry.npmmirror.com && pnpm install

# Copy application code
COPY . .

# Build TypeScript code
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
