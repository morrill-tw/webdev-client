"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Connection() {
  const [status, setStatus] = useState("");

  const readStatus = async () => {
    try {
      const { data } = await axios.get(`${HTTP_SERVER}/lab6/status`);
      setStatus(`${data.mongo ? "connected" : "not connected"} (${data.database}) – ${data.note}`);
    } catch {
      setStatus("unable to reach server");
    }
  };

  return (
    <div id="wd-connection">
      <button
        id="wd-read-connection-status"
        type="button"
        onClick={() => void readStatus()}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Read connection status
      </button>
      {status && (
        <p id="wd-connection-status" className="mt-2">
          Status: <code>{status}</code>
        </p>
      )}
    </div>
  );
}
