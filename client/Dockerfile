FROM node:22-alpine AS build

WORKDIR /client

COPY package.json package-lock.json ./

RUN npm install

COPY . .

ARG VITE_USERS_API_BASE_URL=http://localhost:3000/v1/users
ARG VITE_POSTS_API_BASE_URL=http://localhost:3000/v1/posts
ARG VITE_GOOGLE_AUTH_CLIENT_ID
ENV VITE_USERS_API_BASE_URL=$VITE_USERS_API_BASE_URL
ENV VITE_POSTS_API_BASE_URL=$VITE_POSTS_API_BASE_URL
ENV VITE_GOOGLE_AUTH_CLIENT_ID=$VITE_GOOGLE_AUTH_CLIENT_ID

RUN npm run build

FROM nginx:1.29-alpine

COPY --from=build /client/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]