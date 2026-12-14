import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { DeleteMedicationSheet } from "../../medications/components/DeleteMedicationSheet";
import { MedicationCard } from "../../medications/components/MedicationCard";
import { MedicationLogFlow } from "../components/MedicationLogFlow";
import { useMedications } from "../../medications/hooks/useMedications";
import {
  MedicationLogStatus,
  useTodayMedicationLogs,
} from "../../medications/hooks/useTodayMedicationLogs";
import { deleteMedication } from "../../medications/services/medicationService";
import type { Medication } from "../../medications/types";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";

const STATUS_TEXT: Record<MedicationLogStatus, string> = {
  taken: "تمّ تسجيل المتابعة",
  postponed: "تأجّل التذكير",
  skipped: "سُجّل ما حدث",
};

export function MedicationFollowUpScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { medications } = useMedications();
  const { latest } = useTodayMedicationLogs();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<Medication | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [flowOpen, setFlowOpen] = useState(false);
  const [flowStart, setFlowStart] = useState<"choose" | "postpone">("choose");

  const selected = medications.find((m) => m.id === selectedId) ?? medications[0];
  const many = medications.length > 1;
  const statusText = selected
    ? latest[selected.id]
      ? STATUS_TEXT[latest[selected.id].status]
      : "لم يُسجّل بعد"
    : "";

  async function confirmDelete() {
    if (!toDelete || deleting) return;
    setError("");
    setDeleting(true);
    try {
      await deleteMedication(toDelete.id);
      setToDelete(null);
    } catch {
      setToDelete(null);
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <MainScreen>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <View className="flex-row items-start gap-[18px]">
          <BackButton fallback="/my-day" />
          <Text className="mt-2 flex-1 font-tajawal-bold text-[32px] leading-[45px] text-text-primary">
            متابعة الأدوية
          </Text>
        </View>
        <Text className="mt-[3px] font-tajawal text-sm text-text-secondary">
          {medications.length === 0
            ? "أضف ما تختاره من خطتك، عندما تكون مستعدًا"
            : "اتبع فقط ما دوّنته من وصفتك"}
        </Text>

        {medications.length === 0 ? (
          <View className="mt-[88px]">
            <View className="h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
              <Ionicons name="heart-outline" size={24} color="#173a63" />
              <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
                لا توجد أدوية مضافة
              </Text>
              <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
                لم تُضف أدوية إلى خطتك بعد. يمكنك المتابعة دون إضافة أي دواء.
              </Text>
            </View>

            <View className="mt-11">
              <Button
                title="إضافة دواء إلى خطتي"
                onPress={() =>
                  router.push({ pathname: "/add-medication", params: { returnTo: "/medication-follow-up" } })
                }
              />
            </View>
            <Pressable
              onPress={() => router.replace("/my-day")}
              className="mt-4 h-11 justify-center active:opacity-60"
            >
              <Text className="font-tajawal-bold text-base text-action">العودة إلى يومي</Text>
            </Pressable>
            <Text className="mt-14 font-tajawal text-[15px] text-text-secondary">
              الإضافة يدوية فقط، وفق المعلومات التي لديك من وصفتك.
            </Text>
          </View>
        ) : (
          <>
            <View className="mt-[38px] gap-3.5">
              {medications.map((m) => (
                <Pressable key={m.id} disabled={!many} onPress={() => setSelectedId(m.id)}>
                  <MedicationCard
                    medication={m}
                    selected={many && m.id === selected?.id}
                    onEdit={() =>
                      router.push({
                        pathname: "/add-medication",
                        params: { id: m.id, returnTo: "/medication-follow-up" },
                      })
                    }
                    onDelete={() => setToDelete(m)}
                  />
                </Pressable>
              ))}
            </View>

            <View className="mt-4 min-h-16 justify-center rounded-2xl bg-surface-soft px-5 py-3">
              {many && selected ? (
                <Text className="font-tajawal text-sm text-text-secondary">{selected.name}</Text>
              ) : null}
              <Text className="font-tajawal-medium text-lg text-text-primary">{`حالة اليوم: ${statusText}`}</Text>
            </View>

            {error ? <Text className="mt-3 font-tajawal text-sm text-danger">{error}</Text> : null}

            <View className="mt-6">
              <Button title="تسجيل متابعة الدواء" onPress={() => {
                setFlowStart("choose");
                setFlowOpen(true);
              }} />
            </View>
            <View className="mt-4">
              <Button
                variant="secondary"
                title="تذكيري لاحقًا"
                onPress={() => {
                  setFlowStart("postpone");
                  setFlowOpen(true);
                }}
              />
            </View>
            <Pressable
              onPress={() => router.replace("/my-day")}
              className="mt-4 h-11 justify-center active:opacity-60"
            >
              <Text className="font-tajawal-bold text-base text-action">تخطي التسجيل اليوم</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push("/plan-review")}
              className="mt-4 h-11 justify-center active:opacity-60"
            >
              <Text className="font-tajawal-bold text-base text-action">تعديل خطتي</Text>
            </Pressable>
            <Text className="mt-4 font-tajawal text-sm leading-5 text-text-secondary">
              يمكنك إضافة ملاحظة عند التسجيل، دون تغيير تعليمات وصفتك.
            </Text>
          </>
        )}
      </ScrollView>

      <DeleteMedicationSheet
        visible={!!toDelete}
        loading={deleting}
        onConfirm={confirmDelete}
        onClose={() => setToDelete(null)}
      />
      <MedicationLogFlow
        key={`${flowOpen}-${flowStart}-${selected?.id ?? ""}`}
        visible={flowOpen}
        medication={selected ?? null}
        startAt={flowStart}
        onClose={() => setFlowOpen(false)}
        onDone={() => {
          setFlowOpen(false);
          router.replace("/my-day");
        }}
      />
    </MainScreen>
  );
}
