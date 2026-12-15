// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Public selected-position DTOs. Type-only dependency; no SDK or RPC code executes here. */
import type { readSelectedPositionState } from "./protocols/raydium/flows/selected-state";
export type PositionSelection = { positionMint: string; inputMint: string; inputKind: "native" | "token" };
export type SelectedPositionState = Awaited<ReturnType<typeof readSelectedPositionState>>;
