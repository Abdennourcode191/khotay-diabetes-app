import { createContext, ReactNode, useContext, useState } from "react";

type Value = { editing: boolean; setEditing: (value: boolean) => void };

const PlanFlowContext = createContext<Value>({ editing: false, setEditing: () => {} });

export function PlanFlowProvider({ children }: { children: ReactNode }) {
  const [editing, setEditing] = useState(false);
  return (
    <PlanFlowContext.Provider value={{ editing, setEditing }}>{children}</PlanFlowContext.Provider>
  );
}

export const usePlanFlow = () => useContext(PlanFlowContext);
