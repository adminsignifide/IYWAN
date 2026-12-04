import { createApp } from './app';
import { config } from './config';
import { prisma } from './lib/prisma';

async function main() {
  await prisma.$connect();
  const app = createApp();
  app.listen(config.port, () => console.log(`IYWAN API listening on :${config.port}`));
}

main().catch((e) => { console.error(e); process.exit(1); });
