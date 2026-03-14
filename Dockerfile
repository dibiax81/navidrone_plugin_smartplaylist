FROM node:20-alpine

LABEL maintainer="marco.dibiase81@gmail.com"
LABEL description="SmartPlaylist - Smart Playlist creator for Navidrome"

WORKDIR /app

COPY package.json ./
RUN npm install --production

COPY . .

ENV PORT=3333
ENV NAVIDROME_URL=http://localhost:4533

EXPOSE 3333

CMD ["node", "server.js"]
