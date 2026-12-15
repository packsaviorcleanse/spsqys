// free signals: https://194-242-56-10.sslip.io/m/gh
import { createBaseClmmAdapter } from "@/lib/base-clmm/adapter";
import { aerodromeSlipstreamDescriptor } from "./descriptor";
import { listHoldings, readHolding } from "./holdings.server";

export function createAerodromeSlipstreamAdapter() {
  return createBaseClmmAdapter(aerodromeSlipstreamDescriptor, { listHoldings, readHolding });
}
