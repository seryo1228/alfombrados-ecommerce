# Build de producción: se compila una vez al construir la imagen y se sirve con
# `next start`. Antes corría `next dev` en producción: compilaba cada página en
# la primera visita (12 s), usaba mucha más memoria y el contenedor terminó
# muriendo sin dejar error en los logs.

FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS build
WORKDIR /app
# Next incrusta las NEXT_PUBLIC_* en el bundle al compilar, así que tienen que
# existir en el build. Railway pasa las variables del servicio como build args
# solo si están declaradas acá.
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID \
    NEXT_PUBLIC_TURNSTILE_SITE_KEY=$NEXT_PUBLIC_TURNSTILE_SITE_KEY \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
# Se copia la app compilada completa: el plugin de next-intl busca
# src/i18n/request.ts al cargar next.config.mjs, también en `next start`.
COPY --from=build --chown=node:node /app ./
USER node
EXPOSE 3000
# next start lee PORT del entorno (Railway lo define); 3000 si no existe.
CMD ["npm", "start"]
