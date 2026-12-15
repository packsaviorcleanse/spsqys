// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import "@/lib/engine-host";
import "server-only";
import { buildAndSimulateSelectedZap } from "./selected-zap.server";
import type { BuildAdd } from "../add-prepare";

/** The single complete add build used by the app, MCP, preflight and raw-unit adapter. */
export const buildRaydiumAdd: BuildAdd = async (command, options) => {
  const { wallet, selection, amount, floorBps, toleranceBps } = command;
  return options
    ? buildAndSimulateSelectedZap(wallet, selection, amount, floorBps, toleranceBps, options)
    : buildAndSimulateSelectedZap(wallet, selection, amount, floorBps, toleranceBps);
};
