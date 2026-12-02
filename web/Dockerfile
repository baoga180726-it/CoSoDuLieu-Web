FROM node:24-alpine

WORKDIR /app

COPY package.json server.js db.js ./
COPY public ./public

ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

CMD ["node", "server.js"]
