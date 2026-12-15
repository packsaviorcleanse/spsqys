// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { baseClmmModule } from "@/lib/base-clmm/module";
import { aerodromeSlipstreamDescriptor } from "./descriptor";

export const aerodromeSlipstreamModule = baseClmmModule(aerodromeSlipstreamDescriptor, async () => (await import("./adapter.server")).createAerodromeSlipstreamAdapter());
