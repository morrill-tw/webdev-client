"use client";
import * as client from "./client";
import { useEffect, useState } from "react";

export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  return (
    <div id="wd-hello-route">
      <h4>GET /api/lab5/hello (Next.js Route Handler)</h4>
      {hello.message}
    </div>
  );
}
