FROM node:22-alpine

WORKDIR /app

# Copy dependency files first (for caching)
COPY package*.json ./

RUN npm install

# Copy application source
COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
