// free signals: https://194-242-56-10.sslip.io/m/gh
import { readWithdrawalStatus } from "@/lib/dex";
import { apiError } from "@/lib/api-response";
export async function POST(request: Request) {
    try {
        return Response.json(await readWithdrawalStatus("raydium-clmm", await request.json()), { headers: { "Cache-Control": "no-store" } });
    }
    catch (error) {
        return apiError(error, "Withdrawal verification failed");
    }
}
