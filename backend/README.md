# URL Shortener (Express + TS)

## Run
```bash
cp .env.example .env
docker compose up -d
npm install
npm run prisma:generate
npm run prisma:migrate:dev
npm run dev