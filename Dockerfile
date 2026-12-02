FROM node:26.12.1-alpine
WORKDIR /app
COPY package.json server.js ./
USER node
CMD ["node", "server.js"]
