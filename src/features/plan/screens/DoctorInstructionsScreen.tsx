import { useEffect, useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "../../onboarding/components/OnboardingStepLayout";
import { TextField } from "../../../components/ui/TextField";
import { PickerField } from "../../../components/ui/PickerField";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { isoToDisplay } from "../../../utils/date";
import { AppointmentSheet } from "../components/AppointmentSheet";
import { usePlan } from "../hooks/usePlan";
import { usePlanNext } from "../hooks/usePlanNext";
import { saveDoctorInstructions } from "../services/planService";

export function DoctorInstructionsScreen() {
  const goNext = usePlanNext();
  const { plan, loading } = usePlan();
  const [instructions, setInstructions] = useState("");
  const [notes, setNotes] = useState("");
  const [appointment, setAppointment] = useState<string | null>(null);
  const [filled, setFilled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading || filled) return;
    if (plan) {
      setInstructions(plan.doctorInstructions ?? "");
      setAppointment(plan.appointmentDate);
      setNotes(plan.personalNotes ?? "");
    }
    setFilled(true);
  }, [loading, plan, filled]);

  async function next(withAnswers: boolean) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      if (withAnswers) {
        await saveDoctorInstructions({ instructions, appointmentDate: appointment, notes });
      }
      goNext("/medications");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <OnboardingStepLayout
        step={1}
        label="إعداد خطتك"
        titleSize="md"
        linkTone="primary"
        title={"تعليمات طبيبك،\nفي مكان واحد"}
        subtitle="أضف ما لديك الآن. كل المعلومات هنا اختيارية."
        primaryLabel="متابعة"
        onPrimary={() => next(true)}
        primaryLoading={saving}
        secondaryLabel="تخطّي هذه المعلومات الآن"
        onSecondary={() => next(false)}
        error={error}
      >
        <View className="mt-1">
          <TextField
            label="تعليمات الطبيب (اختياري)"
            placeholder="دوّن إرشادات المتابعة التي شاركها طبيبك معك، بكلماتك."
            multiline
            value={instructions}
            onChangeText={setInstructions}
          />
        </View>
        <View className="mt-[30px]">
          <PickerField
            label="الموعد القادم (اختياري)"
            placeholder="اختر التاريخ إن كان متاحًا"
            value={appointment ? isoToDisplay(appointment) : null}
            onPress={() => setSheetOpen(true)}
          />
        </View>
        <View className="mt-6">
          <TextField
            label="ملاحظات شخصية (اختياري)"
            placeholder="أي تفاصيل تودّ الاحتفاظ بها"
            value={notes}
            onChangeText={setNotes}
          />
        </View>
      </OnboardingStepLayout>

      <AppointmentSheet
        visible={sheetOpen}
        value={appointment}
        onSave={(iso) => {
          setAppointment(iso);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}