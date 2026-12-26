FROM node:24-alpine AS compilar
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY index.html vite.config.js ./
COPY tools/comprimir.mjs ./tools/
COPY src ./src
COPY public ./public
COPY 19x ./19x
COPY kuna ./kuna
COPY scorpion ./scorpion
COPY fiveseven ./fiveseven
COPY m82 ./m82
COPY pitviper ./pitviper
COPY glock18 ./glock18
COPY glock17g6 ./glock17g6
COPY glock19g6 ./glock19g6
COPY glock17g5 ./glock17g5
COPY glock22 ./glock22
COPY glock20 ./glock20
COPY tti34 ./tti34
COPY ppsh41 ./ppsh41
COPY kimber ./kimber
COPY luger ./luger
COPY staccato ./staccato
COPY fnx45 ./fnx45
COPY shadow2 ./shadow2
COPY tx22 ./tx22
COPY mc9 ./mc9
COPY p211 ./p211
COPY m4a1 ./m4a1
COPY scar ./scar
COPY beretta93r ./beretta93r
COPY colt1911 ./colt1911
COPY deagle ./deagle
COPY mp40 ./mp40
COPY ppk ./ppk
COPY ak47 ./ak47
COPY draco ./draco
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=8080 HOST=0.0.0.0 DATOS=/datos
COPY package.json ./
COPY server ./server
COPY --from=compilar /app/dist ./dist
RUN mkdir /datos && chown node:node /datos
USER node
VOLUME /datos
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -qO- http://127.0.0.1:8080/api/salud || exit 1
CMD ["node", "server/server.mjs"]
