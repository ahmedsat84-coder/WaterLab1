import { useState } from "react";
import useApi from "./useApi";

// Custom hook: list, save and delete one resource
export default function useCrud(url) {
  const [version, setVersion] = useState(0);
  const [message, setMessage] = useState("");
  const { data, error } = useApi(`${url}?v=${version}`);

  async function send(path, method, body) {
    const res = await fetch(url + path, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
    setMessage(res.ok ? "saved" : "actionError");
    if (res.ok) setVersion((v) => v + 1);
    return res.ok;
  }
  return { data, error, message, send };
}
