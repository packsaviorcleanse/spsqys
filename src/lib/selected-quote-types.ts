// free signals: https://194-242-56-10.sslip.io/m/gh
/** Compile-time quote DTO; the builder remains the single source of its field types. */
import type { getSelectedQuoteBundle } from "./selected-quote";
export type SelectedQuote = Awaited<ReturnType<typeof getSelectedQuoteBundle>>["quote"];
