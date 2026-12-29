FROM node:24-bookworm-slim

WORKDIR /matcha
ENV NODE_ENV=development

COPY package.json /matcha/package.json

COPY yarn.lock /matcha/yarn.lock
RUN yarn install --frozen-lockfile

COPY .env /matcha/.env
COPY . /matcha

CMD ["yarn","start"]

EXPOSE 8080
