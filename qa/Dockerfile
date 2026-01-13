FROM node:18

WORKDIR /qa

COPY package*.json ./
RUN npm install

COPY . .

CMD ["sh", "-c", "npm run risk && npm run health"]
