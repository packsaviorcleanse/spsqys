// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createBaseClmmAdapter } from "@/lib/base-clmm/adapter";
import { uniswapV3BaseDescriptor } from "./descriptor";
import { listHoldings, readHolding } from "./holdings.server";

export function createUniswapV3BaseAdapter() {
  return createBaseClmmAdapter(uniswapV3BaseDescriptor, { listHoldings, readHolding });
}
