FROM node:alpine

WORKDIR /app 

COPY package.json ./

RUN npm install 

COPY . .

EXPOSE 5051

CMD ["npm" , "run" , "dev"]