import { Stack } from "expo-router";
import { PlanFlowProvider } from "../../features/plan/PlanFlowContext";

export default function PlanLayout() {
  return (
    <PlanFlowProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </PlanFlowProvider>
  );
}