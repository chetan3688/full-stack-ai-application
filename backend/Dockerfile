#   ==============================================
#   Build backend application 
#   ==============================================

FROM node:22-bookworm-slim AS build

# set working directory 
WORKDIR app/

#copy package file
COPY package*.json ./

# install dependencies
RUN npm ci

# copy prisma schema
# COPY prisma ./prisma/

# generate prisma client
# RUN npx prisma generate

# copy backend soure code
COPY . .

# compile typescript
RUN npm run build

# remove development dependencies
RUN npm prune --omit=dev



#   =========================================
#   Stage 2: Production backend 
#   =========================================

FROM node:22-bookworm-slim as Production

# set working directory
WORKDIR /app

# set production environment
ENV NODE_ENV=production 


# copy production dependencies
COPY --from=build --chown=node:node /app/node_modules ./node_modules

#copy compile application 
COPY --from=build --chown=node:node /app/dist ./dist

# copy package information 
COPY --from=build --chown=node:node /app/package.json ./package.json

# create non-root application user
USER node

# copy prisma schema
# COPY --from=build -chown=node:node /app/prisma ./prisma

# expose prot
EXPOSE 3000

# start node.js application
CMD ["node", "dist/index.js"]