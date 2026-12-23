"use client";

import { useSyncExternalStore } from "react";

const KEY = "sagar-shop-name";
const listeners = new Set<() => void>();
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};

/** The business name typed on /templates. It stays in this browser, so every template can start with it. */
export const useShopName = () => useSyncExternalStore(subscribe, () => localStorage.getItem(KEY) ?? "", () => "");
export function setShopName(name: string) {
  if (name.trim()) localStorage.setItem(KEY, name);
  else localStorage.removeItem(KEY);
  listeners.forEach((f) => f());
}
