// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Internal signed-compound validation, after the transport's permit check. */
import type { Connection, VersionedTransaction } from "@solana/web3.js";
import type { CompoundSummary } from "@sofinance/engine/compound-types";

export type CompoundValidationCommand = {
  transaction: VersionedTransaction;
  wallet: string;
  summary: CompoundSummary;
  prepared?: VersionedTransaction;
};
/** Position admission and simulation of a signed compound. Preserves transaction and Connection identities; does not authorize or broadcast. */
export type ValidateSignedCompound = (command: CompoundValidationCommand, connection: Connection) => Promise<void>;
