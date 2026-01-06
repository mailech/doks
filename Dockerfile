#Command   Argument
FROM node:25
WORKDIR /app
COPY .  .
RUN npm install
EXPOSE 2000
# RUN npm start
CMD ["npm", "start"]

