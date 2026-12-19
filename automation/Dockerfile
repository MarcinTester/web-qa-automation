
# IMPORTANT:
# Match this version to @playwright/test in package-lock.json.
ARG PLAYWRIGHT_VERSION=1.65.1

FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble

WORKDIR /work

COPY automation/package*.json ./

RUN npm ci

COPY automation/ ./

CMD ["npx", "playwright", "test"]
