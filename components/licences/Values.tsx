"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { LicenceValues } from "@/lib/licences/checklist";
import { cases } from "./data";

type State = { values: LicenceValues; changed: boolean; set: (part: Partial<LicenceValues>) => void; load: (v: LicenceValues) => void };
const Context = createContext<State | null>(null);

/** The answers are shared, so the hero and the examples can fill in the checklist. */
export function ValuesProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState(cases[0].values);
  const [changed, setChanged] = useState(false);
  return (
    <Context.Provider value={{ values, changed, set: (part) => { setChanged(true); setValues((v) => ({ ...v, ...part })); }, load: (v) => { setChanged(true); setValues(v); } }}>{children}</Context.Provider>
  );
}
export function useValues() {
  const state = useContext(Context);
  if (!state) throw new Error("useValues needs ValuesProvider");
  return state;
}
