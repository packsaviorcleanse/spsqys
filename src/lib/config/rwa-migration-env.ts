// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { rwaConnectionTarget } from "../../db/connection";
import { getRwaDatabaseCaPem, getRwaExpectedRole } from "./rwa-database-env";

/** CLI only. Never fall back to the request/worker connection by accident. */
export function getRwaMigrationUrl() {
  const url = process.env.SOFINANCE_RWA_MIGRATION_DATABASE_URL;
  if (!url) throw new Error("SOFINANCE_RWA_MIGRATION_DATABASE_URL is required");
  rwaConnectionTarget(url, getRwaExpectedRole(), false, getRwaDatabaseCaPem());
  return url;
}
