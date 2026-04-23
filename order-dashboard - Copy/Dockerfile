# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Accept build arguments and set as environment variables
ARG REACT_APP_CUSTOMER_URL
ARG REACT_APP_ORDER_URL
ENV REACT_APP_CUSTOMER_URL=$REACT_APP_CUSTOMER_URL
ENV REACT_APP_ORDER_URL=$REACT_APP_ORDER_URL

RUN npm run build

# Production stage with nginx and custom config
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]