# ─── Stage 1: Build ──────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies first (layer cache)
COPY package*.json ./
RUN npm ci

# Build-time ARGs: Vite bakes import.meta.env.* values into the bundle at build time.
# Override with --build-arg when running docker build.
ARG VITE_URL_SQL_MIGRATION=""
ARG URL_SQL_MIGRATION=""
ARG VITE_SQL_FILE_FIELD_NAME="files"

ENV VITE_URL_SQL_MIGRATION=${VITE_URL_SQL_MIGRATION}
ENV URL_SQL_MIGRATION=${URL_SQL_MIGRATION}
ENV VITE_SQL_FILE_FIELD_NAME=${VITE_SQL_FILE_FIELD_NAME}

# Copy source and build
COPY . .
RUN npm run build

# ─── Stage 2: Production ─────────────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy built output from builder stage
COPY --from=builder /app/build ./build
COPY --from=builder /app/public ./public

# remix-serve listens on port 3000 by default
EXPOSE 3000

# Runtime env var: override the backend API URL when starting the container.
# e.g. docker run -e BACKEND_URL=http://your-backend:8080 ...
ENV BACKEND_URL=http://localhost:8080

CMD ["npm", "run", "start"]
