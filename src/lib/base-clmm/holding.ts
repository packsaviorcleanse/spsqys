// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** One concentrated position on Base, as the holdings scan or a test fixture reports it. */
export type BaseHolding = {
  tokenId: string;
  owner: string;
  poolId: string;
  tickLower: number;
  tickUpper: number;
  liquidity: string;
  owed0: string;
  owed1: string;
};
