import React, { useEffect, useState } from "react";
import { Users } from "lucide-react";

const VISITOR_API_URL =
  process.env.REACT_APP_VISITOR_API_URL || "/api/visitors";

const VisitorCounter = () => {
  const [visitorCount, setVisitorCount] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchVisitors = async () => {
      try {
        const res = await fetch(VISITOR_API_URL, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;
        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) return;
        const data = await res.json();
        const count =
          typeof data?.totalVisitors === "number"
            ? data.totalVisitors
            : typeof data?.totalViews === "number"
              ? data.totalViews
              : null;
        if (isMounted && count !== null) {
          setVisitorCount(count);
        }
      } catch {
        // Fail silently if the visitor API is unreachable
      }
    };

    fetchVisitors();
    return () => {
      isMounted = false;
    };
  }, []);

  if (visitorCount === null) {
    return null;
  }

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand font-sans-ui text-xs font-semibold tracking-wide"
      title="Total website visitors"
      aria-label={`Total website visitors: ${visitorCount.toLocaleString("en-IN")}`}
    >
      <Users size={14} className="shrink-0 text-brand" aria-hidden="true" />
      <span className="uppercase text-[10px] tracking-[0.12em] text-brand/80">
        Visitors
      </span>
      <span className="font-bold tabular-nums text-brand">
        {visitorCount.toLocaleString("en-IN")}
      </span>
    </div>
  );
};

export default VisitorCounter;
