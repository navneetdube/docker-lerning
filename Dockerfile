FROM node

WORKDIR /app

COPY . .

RUN npm install

EXPOSE 900

CMD ["node","server.js"]
