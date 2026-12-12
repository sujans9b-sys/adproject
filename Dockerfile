# Stage 1: Build React Frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
ENV VITE_API_BASE_URL=/api
RUN npm run build

# Stage 2: Build Spring Boot Backend
FROM maven:3.9-eclipse-temurin-17 AS backend-build
WORKDIR /app/backend
COPY backend/pom.xml ./
RUN mvn dependency:go-offline -B
COPY backend/src ./src
RUN mvn clean package -DskipTests

# Stage 3: Unified Runtime (Nginx + Spring Boot)
FROM eclipse-temurin:17-jre-alpine
RUN apk add --no-cache nginx && mkdir -p /run/nginx

WORKDIR /app
COPY --from=backend-build /app/backend/target/*.jar /app/app.jar
COPY --from=frontend-build /app/frontend/dist /usr/share/nginx/html
COPY docker/nginx.conf.template /etc/nginx/nginx.conf.template

EXPOSE 10000

CMD ["sh", "-c", "LISTEN_PORT=\"${PORT:-10000}\" && sed \"s/__PORT__/${LISTEN_PORT}/g\" /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf && java -Xms128m -Xmx320m -jar /app/app.jar & exec nginx -g \"daemon off;\""]
