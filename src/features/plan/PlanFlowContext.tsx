import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";
import type { Href } from "expo-router";

type Value = {
  returnTo: Href | null; // where to go after editing; null = the normal plan flow
  startEditing: (returnTo: Href) => void;
  stopEditing: () => void;
};

const PlanFlowContext = createContext<Value>({
  returnTo: null,
  startEditing: () => {},
  stopEditing: () => {},
});

export function PlanFlowProvider({ children }: { children: ReactNode }) {
  const [returnTo, setReturnTo] = useState<Href | null>(null);
  const startEditing = useCallback((target: Href) => setReturnTo(target), []);
  const stopEditing = useCallback(() => setReturnTo(null), []);
  const value = useMemo(
    () => ({ returnTo, startEditing, stopEditing }),
    [returnTo, startEditing, stopEditing]
  );

  return <PlanFlowContext.Provider value={value}>{children}</PlanFlowContext.Provider>;
}

export const usePlanFlow = () => useContext(PlanFlowContext);
