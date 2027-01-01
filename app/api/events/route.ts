import { NextResponse, type NextRequest } from "next/server";
import { CONSENT_COOKIE, isAnalyticsAllowed } from "@/lib/consent";
import { recordAnalyticsEvent } from "@/lib/analytics";
import { analyticsEventSchema } from "@/lib/analytics-validation";
import { allowRequest } from "@/lib/rate-limit";
import { runtimeCapabilities } from "@/lib/runtime-capabilities";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);

  if (contentLength > 2_000) {
    return NextResponse.json({ error: "Solicitud demasiado grande" }, { status: 413 });
  }

  if (!allowRequest(request.headers, "analytics", 120, 60_000)) {
    return new NextResponse(null, { status: 429 });
  }

  const parsed = analyticsEventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Evento inválido" }, { status: 400 });
  }

  if (!runtimeCapabilities.analytics || !isAnalyticsAllowed(request.cookies.get(CONSENT_COOKIE)?.value, request.headers)) {
    return new NextResponse(null, { status: 204 });
  }
  try {
    if (!await recordAnalyticsEvent(parsed.data)) return new NextResponse(null, { status: 503 });
  } catch {
    return new NextResponse(null, { status: 503 });
  }

  return new NextResponse(null, { status: 204 });
}
