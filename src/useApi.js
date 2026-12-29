import { useEffect, useState } from "react";

// Custom hook: loads JSON from the ASP.NET API
export default function useApi(url) {
  const [state, setState] = useState({ data: null, error: false });

  useEffect(() => {
    let active = true;
    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => active && setState({ data, error: false }))
      .catch(() => active && setState({ data: null, error: true }));
    return () => { active = false; };
  }, [url]);

  return state;
}
