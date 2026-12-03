"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

export function ToastHost() {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onToast(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      setMessage(detail);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(null), 2600);
    }
    window.addEventListener("sh:toast", onToast);
    return () => {
      window.removeEventListener("sh:toast", onToast);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={`toast${message ? " show" : ""}`} role="status" aria-live="polite">
      <Check aria-hidden />
      <span>{message}</span>
    </div>
  );
}