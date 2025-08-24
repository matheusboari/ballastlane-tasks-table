FROM node:20-slim

WORKDIR /app

# Install system dependencies required for Prisma
RUN apt-get update && apt-get install -y \
    openssl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Install pnpm
RUN npm install -g pnpm

# Copy dependency files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy configuration files
COPY tsconfig.json ./
COPY prisma ./prisma/

# Generate Prisma client
RUN pnpm db:generate

# Expose port
EXPOSE 3001

# Command to run in development
CMD ["pnpm", "dev"]
