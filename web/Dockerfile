FROM node:24-alpine

WORKDIR /app

COPY package.json server.js db.js db-sqlite.js db-sqlserver.js ./
COPY public ./public

ENV HOST=0.0.0.0
ENV PORT=3000
ENV DB_ENGINE=sqlite

EXPOSE 3000

CMD ["node", "server.js"]
