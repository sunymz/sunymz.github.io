import { useCallback, useEffect, useState } from "react";
import defaultContent from "../../public/content.json";
import type { SiteContent } from "../types/content";

export function useContent() {
  const [content, setContent] = useState<SiteContent>(defaultContent as SiteContent);
  const [source, setSource] = useState<"BUNDLED" | "LIVE_JSON">("BUNDLED");
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("./content.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const parsed = (await res.json()) as Partial<SiteContent>;
      setContent({
        ...(defaultContent as SiteContent),
        ...parsed,
      });
      setSource("LIVE_JSON");
    } catch {
      setSource("BUNDLED");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { content, source, loading, reload };
}
