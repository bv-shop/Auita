FROM us-central1-docker.pkg.dev/aiuta-dev/ci-public/node:18.19-alpine3.18@sha256:c0a5f02df6e631b75ee3037bd4389ac1f91e591c5c1e30a0007a7d0babcd4cd3

EXPOSE 8080
WORKDIR /app

ENV NODE_ENV=production
ADD package.json /app/package.json
ADD package-lock.json /app/package-lock.json
# https://snyk.io/blog/10-best-practices-to-containerize-nodejs-web-applications-with-docker/
RUN npm ci --omit=dev
COPY . .
RUN npm run build

# Prisma ORM's config can not contatenate env vars.
# https://github.com/prisma/prisma/discussions/4795
# So to correctly pass a secret one can either put whole DATABASE_URL to the secret manager to suffer from inconsistency
# or to do a hack like this with the runtime env construction
CMD sh -c 'export \
    DATABASE_URL="postgresql://$DB_USER:$SECRET_DB_USER_PASSWORD@$DB_NODE_IP_ADDRESS:5432/$DB_NAME?schema=public" && \
    npm run docker-start'
