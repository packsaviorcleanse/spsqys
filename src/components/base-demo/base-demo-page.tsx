// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"use client";

import { BaseDemoView } from "./base-demo-view";
import { useBaseDemo } from "./use-base-demo";

export function BaseDemoPage({ txBlocked = false }: { txBlocked?: boolean }) {
  const demo = useBaseDemo(txBlocked);
  return <BaseDemoView {...demo} />;
}
