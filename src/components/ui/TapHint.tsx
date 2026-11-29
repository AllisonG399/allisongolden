"use client";

import { useEffect, useState } from "react";

type TapHintProps = {
  className?: string;
  autoHideDelay?: number; // ms (optional)
};

export default function TapHint({
  className = "",
  autoHideDelay = 4000,
}: TapHintProps) {
  const [visible, setVisible] = useState(true);

  // auto-hide after delay
  useEffect(() => {
    if (!autoHideDelay) return;

    const timer = setTimeout(() => {
      setVisible(false);
    }, autoHideDelay);

    return () => clearTimeout(timer);
  }, [autoHideDelay]);

  if (!visible) return null;

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center z-30 md:hidden ${className}`}
    >
      <div className="relative flex items-center justify-center">
        {/* pulse rings */}
        <span className="absolute h-14 w-14 rounded-full bg-highlight/20 animate-ping"></span>
        <span className="absolute h-10 w-10 rounded-full bg-highlight/30 animate-ping delay-200"></span>

        {/* center dot */}
        <span className="relative h-3 w-3 rounded-full bg-highlight shadow-md"></span>
      </div>
    </div>
  );
}