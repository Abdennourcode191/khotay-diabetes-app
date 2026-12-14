import { Alert } from "react-native";
import { removeDemoData, seedDemoData } from "./useDemoData";

export function useDemoData() {
  const enabled = __DEV__ || process.env.EXPO_PUBLIC_DEMO_MODE === "true";

  function showMenu() {
    if (!enabled) return;
    Alert.alert(
      "بيانات تجريبية",
      "اختر الإجراء المطلوب",
      [
        {
          text: "تحميل بيانات تجريبية",
          onPress: () => {
            void seedDemoData()
              .then(() => Alert.alert("تم", "تم تحميل البيانات التجريبية"))
              .catch(() => Alert.alert("تعذر التحميل", "حاول مجددًا"));
          },
        },
        {
          text: "حذف البيانات التجريبية",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "تأكيد الحذف",
              "سيتم حذف البيانات التجريبية فقط.",
              [
                { text: "إلغاء", style: "cancel" },
                {
                  text: "حذف",
                  style: "destructive",
                  onPress: () => {
                    void removeDemoData()
                      .then(() => Alert.alert("تم", "تم حذف البيانات التجريبية"))
                      .catch(() => Alert.alert("تعذر الحذف", "حاول مجددًا"));
                  },
                },
              ]
            );
          },
        },
        { text: "إلغاء", style: "cancel" },
      ]
    );
  }

  return { enabled, showMenu };
}
