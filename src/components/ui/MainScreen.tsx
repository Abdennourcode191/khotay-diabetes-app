import { ReactNode } from "react";
import { BottomNav, TabKey } from "./BottomNav";
import { Screen } from "./Screen";

export function MainScreen({ active = "my-day", children }: { active?: TabKey; children: ReactNode }) {
  return (
    <Screen>
      {children}
      <BottomNav active={active} />
    </Screen>
  );
}
