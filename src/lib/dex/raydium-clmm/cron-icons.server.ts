// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import "server-only";
import { resolveTokenIcons } from "@/lib/token-icons/resolve";
import { raydiumPoolSource } from "@/lib/dex/raydium-clmm/pool-source";
import type { CronIconInput } from "../cron-discovery";

export function readRaydiumCronIcons({ mints, fetcher, signal }: CronIconInput) {
  return resolveTokenIcons("solana", mints, raydiumPoolSource.iconSources(fetcher), { signal });
}
