"use client";

export function toast(message: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("sh:toast", { detail: message }));
}