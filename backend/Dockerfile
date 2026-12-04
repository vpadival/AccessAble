FROM node:22-bookworm-slim
WORKDIR /app/backend
ENV NODE_ENV=production PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npx playwright install --with-deps chromium && chmod -R a+rX /ms-playwright
COPY --chown=node:node backend/src ./src
COPY agents/package.json /app/agents/package.json
COPY agents/src /app/agents/src
RUN mkdir .accessable-artifacts && chown node:node .accessable-artifacts
USER node
EXPOSE 4000
CMD ["node", "src/server.js"]
