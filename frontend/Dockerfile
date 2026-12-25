#   ========================================
#   STAGE 1: BUILD REACT APPLICATION
#   ========================================

FROM node:22-alpine AS build
# set working directory
WORKDIR /app

# copy package files
COPY package*.json ./

# install dependencies 
RUN npm ci

# copy complete frontend source code
COPY ..

# API url available during vite build
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Build React application
RUN npm run build


#   =====================================
#   STAGE 2: PRODUCTION NGINX SERVER
#   =====================================

FROM nginx:alpine AS PRODUCTION

# Remove default nginx configuration
RUN rm /etc/nginx/conf.d/default.conf

# copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy React production build
COPY --from=build /app/dist /user/share/nignx/html

#expose nginx port 
EXPOSE 80

# start nginx
CMD["nginx", "-g", "daemon off;"]

