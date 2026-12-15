# Stage 1: Install dependancies, run checks/build, create dist
FROM node:16-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run lint && npm run prettier && CI=true npm run test && npm run build

# Stage 2: Serve built static files with Nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
