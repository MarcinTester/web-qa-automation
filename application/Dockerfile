FROM node:22-bookworm-slim

WORKDIR /app

# System dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Install dependencies
COPY application/package*.json ./
RUN npm ci

# Copy application
COPY application/ ./

# Generate Prisma client
RUN npx prisma generate

# Build frontend
ARG VITE_API_BASE_URL=http://api:3001/api
ENV VITE_API_BASE_URL=http://localhost:3001/api/

RUN npm run build

EXPOSE 3001 5173

CMD ["npm", "run", "start"]
