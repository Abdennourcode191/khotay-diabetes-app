import { Href, useRouter } from "expo-router";
import { usePlanFlow } from "../PlanFlowContext";

export function usePlanNext() {
  const router = useRouter();
  const { returnTo, stopEditing } = usePlanFlow();

  return (next: Href) => {
    if (returnTo) {
      const target = returnTo;
      stopEditing();
      router.dismissTo(target);
    } else {
      router.push(next);
    }
  };
}
