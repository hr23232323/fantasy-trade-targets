export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.POSTHOG_KEY ?? "";
  const enabled = process.env.ENABLE_POSTHOG === "1" && /^phc_[A-Za-z0-9_-]+$/.test(token);

  return Response.json(
    {
      ENABLE_POSTHOG: enabled ? "1" : "0",
      POSTHOG_KEY: enabled ? token : "",
      POSTHOG_HOST: process.env.POSTHOG_HOST || "",
    },
    {
      headers: {
        "Cache-Control": "private, no-store",
      },
    },
  );
}
