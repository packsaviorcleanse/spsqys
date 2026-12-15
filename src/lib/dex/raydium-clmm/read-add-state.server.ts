// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import "@/lib/engine-host";
import "server-only";
import { readSelectedPositionState } from "@sofinance/engine/protocols/raydium/flows/selected-state";
import { rpcReadConnection } from "@sofinance/engine/rpc";
import type { ReadAddState } from "../selected-read";

export const readRaydiumAddState: ReadAddState = ({ wallet, selection }) =>
  readSelectedPositionState(wallet, selection, rpcReadConnection());
