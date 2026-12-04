const did = "did:plc:upeqrekflsv7op7gtajplcrh";

export const GET = () =>
  new Response(did, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });

export const dynamic = "force-static";
