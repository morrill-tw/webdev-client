const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export async function GET() {
  try {
    const res = await fetch(`${HTTP_SERVER}/lab6/connection`, {
      cache: "no-store",
    });
    return Response.json(await res.json(), { status: res.status });
  } catch {
    return Response.json(
      {
        mongo: "unknown",
        database: null,
        note: "unable to reach server",
      },
      { status: 502 },
    );
  }
}
