# build environment
FROM node:13.12.0-alpine as build
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY package.json ./
COPY package-lock.json ./
RUN npm config set @bit:registry https://node.bit.dev
RUN npm i  webpack -g
RUN npm i  webpack-cli -g
RUN npm i --save-dev html-webpack-plugin
RUN npm install react-scripts@3.4.1 -g --silent
COPY . ./
RUN npm run build

# production environment
FROM nginx:stable-alpine
RUN echo "dist"
RUN echo $(ls -1 /app/dist)
COPY --from=build /app/dist /usr/share/nginx/html
COPY keycloak.json /usr/share/nginx/html
COPY favicon.svg /usr/share/nginx/html
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
