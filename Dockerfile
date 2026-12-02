FROM node:26.12.1-alpine
WORKDIR /app
COPY package.json server.js ./
RUN echo "bad-build: this step fails on purpose" && exit 1
USER node
CMD ["node", "server.js"]
