FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY server ./server
COPY public ./public
ENV PORT=3090
ENV LVYA_DATA_DIR=/app/data
VOLUME ["/app/data"]
EXPOSE 3090
CMD ["node", "server/index.mjs"]
