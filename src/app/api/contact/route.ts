import { inquiry, save } from "@/server/inquiries";
export const runtime = "nodejs";
const fail = (status: number) => Response.json({ ok: false }, { status });
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== (process.env.SITE_ORIGIN || new URL(req.url).origin))
    return fail(403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (!req.body) return fail(400);
  const reader = req.body.getReader();
  let payload = "",
    size = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        return fail(413);
      }
      payload += decoder.decode(value, { stream: true });
    }
    payload += decoder.decode();
  } catch {
    return fail(400);
  }
  const result = inquiry.safeParse(
    await Promise.resolve()
      .then(() => JSON.parse(payload))
      .catch(() => null),
  );
  if (!result.success) return fail(400);
  try {
    if (!(await save(result.data))) return fail(429);
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    console.error("Inquiry storage unavailable");
    return fail(503);
  }
}
