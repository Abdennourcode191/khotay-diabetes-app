import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../../onboarding/components/OnboardingStepLayout";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { Button } from "../../../components/ui/Button";
import { MedicationCard } from "../../medications/components/MedicationCard";
import { DeleteMedicationSheet } from "../../medications/components/DeleteMedicationSheet";
import { useMedications } from "../../medications/hooks/useMedications";
import { deleteMedication } from "../../medications/services/medicationService";
import type { Medication } from "../../medications/types";
import { usePlanNext } from "../hooks/usePlanNext";

export function MedicationsScreen() {
  const router = useRouter();
  const goNext = usePlanNext();
  const { added } = useLocalSearchParams<{ added?: string }>();
  const { medications, loading } = useMedications();
  const [expiredBanner, setExpiredBanner] = useState<string>();
  const [toDelete, setToDelete] = useState<Medication | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const isEmpty = !loading && medications.length === 0;
  const showBanner = !!added && expiredBanner !== added;

  // The "medication added" banner shows for a few seconds after coming back from the form
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setExpiredBanner(added), 3500);
    return () => clearTimeout(timer);
  }, [added]);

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
    <>
      <OnboardingStepLayout
        step={3}
        label="إعداد خطتك"
        title={isEmpty ? "أضف معلوماتك\nعندما تكون جاهزًا" : "أدويتك،\nكما أدخلتها"}
        subtitle={
          isEmpty
            ? "يمكنك المتابعة الآن والعودة لإضافة أدويتك لاحقًا."
            : "راجع المعلومات، وأضف دواءً آخر إن أردت."
        }
        primaryLabel={isEmpty ? "المتابعة دون أدوية الآن" : "متابعة"}
        onPrimary={() => goNext("/plan-preferences")}
        error={error}
      >
        {isEmpty ? (
          <View className="mt-[42px]">
            <View className="h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
              <Ionicons name="heart-outline" size={24} color="#173a63" />
              <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
                لا توجد أدوية مضافة بعد
              </Text>
              <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
                ستظهر هنا المعلومات التي تدخلها من وصفتك.
              </Text>
            </View>
            <View className="mt-[50px]">
              <Button
                variant="secondary"
                title="إضافة دواء يدويًا"
                onPress={() => router.push("/add-medication")}
              />
            </View>
          </View>
        ) : (
          <View className="mt-2.5">
            {showBanner ? (
              <View className="mb-5 h-[34px] justify-center rounded-[10px] bg-surface-soft px-3">
                <Text className="font-tajawal-bold text-[15px] text-action">✓  تمت إضافة الدواء</Text>
              </View>
            ) : null}

            <View className="gap-3.5">
              {medications.map((m) => (
                <MedicationCard
                  key={m.id}
                  medication={m}
                  onEdit={() => router.push({ pathname: "/add-medication", params: { id: m.id } })}
                  onDelete={() => setToDelete(m)}
                />
              ))}
            </View>

            <View className="mt-8">
              <Button
                variant="secondary"
                title="إضافة دواء آخر"
                onPress={() => router.push("/add-medication")}
              />
            </View>
            <Text className="mt-7 font-tajawal text-[15px] leading-[21px] text-text-secondary">
              هذه معلوماتك المنقولة من وصفتك، وليست توصية علاجية من خُطاي.
            </Text>
          </View>
        )}
      </OnboardingStepLayout>

      <DeleteMedicationSheet
        visible={!!toDelete}
        loading={deleting}
        onConfirm={confirmDelete}
        onClose={() => setToDelete(null)}
      />
    </>
  );
}
