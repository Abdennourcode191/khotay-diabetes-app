import { Href, useRouter } from "expo-router";
import { usePlanFlow } from "../PlanFlowContext";

export function usePlanNext() {
  const router = useRouter();
  const { editing, setEditing } = usePlanFlow();

  return (next: Href) => {
    if (editing) {
      setEditing(false);
      router.dismissTo("/plan-review");
    } else {
      router.push(next);
    }
  };
}
