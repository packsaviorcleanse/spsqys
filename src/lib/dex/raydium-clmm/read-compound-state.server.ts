// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import "@/lib/engine-host";
import "server-only";
import { readCompoundPositionState } from "@sofinance/engine/protocols/raydium/flows/compound-state";
import type { ReadCompoundState } from "../compound-read";
export const readRaydiumCompoundState: ReadCompoundState = ({ wallet, positionMint }, connection) =>
  readCompoundPositionState(wallet, positionMint, connection);
