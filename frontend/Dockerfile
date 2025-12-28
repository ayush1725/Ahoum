# Use Node 20 as required by your Next.js version
FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy the rest of the code
COPY . .

# Expose the port Next.js runs on
EXPOSE 3000

# For development, we don't RUN npm run build here. 
# The command is handled by docker-compose.
CMD ["npm", "run", "dev"]