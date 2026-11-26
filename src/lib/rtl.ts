import { I18nManager } from "react-native";

// Tallo is Arabic-first, so the whole layout runs right-to-left.
export function setupRTL() {
  if (!I18nManager.isRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
  }
}