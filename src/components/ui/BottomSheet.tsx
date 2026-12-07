import { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = { visible: boolean; onClose: () => void; children: ReactNode };

export function BottomSheet({ visible, onClose, children }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <Pressable
          className="flex-1 justify-end"
          style={{ backgroundColor: "rgba(23,58,99,0.35)" }}
          onPress={onClose}
        >
          {/* This inner Pressable stops taps on the sheet from closing it */}
          <Pressable
            onPress={() => {}}
            className="rounded-t-3xl bg-canvas px-7 pt-6"
            style={{ direction: "rtl", paddingBottom: insets.bottom + 24 }}
          >
            {children}
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}