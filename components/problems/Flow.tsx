"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { complaints, type CauseId, type Question } from "@/lib/problems/causes";

type Flow = {
  complaint: number | null;
  /** The answers chosen so far, as positions. */
  path: number[];
  question: Question | null;
  cause: CauseId | null;
  /** The cause used by the 14-day plan, and what the visitor calls the problem. */
  plan: { cause: CauseId; name: string } | null;
  choose: (complaint: number) => void;
  answer: (i: number) => void;
  back: () => void;
  restart: () => void;
  setPlan: (p: Flow["plan"]) => void;
};
const Context = createContext<Flow | null>(null);

function follow(complaint: number, path: number[]) {
  let at: Question | CauseId = complaints[complaint].first;
  for (const i of path) at = (at as Question).answers[i].to;
  return at;
}

export function FlowProvider({ children }: { children: ReactNode }) {
  const [complaint, setComplaint] = useState<number | null>(null);
  const [path, setPath] = useState<number[]>([]);
  const [plan, setPlan] = useState<Flow["plan"]>(null);
  const value = useMemo<Flow>(() => {
    const at = complaint === null ? null : follow(complaint, path);
    return {
      complaint,
      path,
      question: at && typeof at !== "string" ? at : null,
      cause: typeof at === "string" ? at : null,
      plan,
      choose: (i) => { setComplaint(i); setPath([]); },
      answer: (i) => {
        const next = [...path, i];
        const end = follow(complaint!, next);
        setPath(next);
        if (typeof end === "string") setPlan({ cause: end, name: complaints[complaint!].say });
      },
      back: () => (path.length ? setPath(path.slice(0, -1)) : setComplaint(null)),
      restart: () => { setComplaint(null); setPath([]); },
      setPlan,
    };
  }, [complaint, path, plan]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useFlow() {
  const flow = useContext(Context);
  if (!flow) throw new Error("useFlow needs FlowProvider");
  return flow;
}

const never = () => () => {};
const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};
/** Today as 2026-12-23. Empty in the server's HTML, because the server does not know the visitor's date. */
export const useToday = () => useSyncExternalStore(never, today, () => "");
