FROM node:24-alpine
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY ./ui/package.json ./ui/package-lock.json ./
RUN npm ci
COPY ./ui .

EXPOSE 3000
CMD ["npm", "start"]
