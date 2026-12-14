import { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FloatingShadow } from "../../constants/theme";

type Props = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  tone?: "canvas" | "white";
  handle?: boolean;
};

export function BottomSheet({ visible, onClose, children, tone = "canvas", handle }: Props) {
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
            className={`px-7 pt-6 ${
              tone === "white" ? "rounded-t-[32px] bg-white" : "rounded-t-[32px] bg-background"
            }`}
            style={[
              { direction: "rtl", paddingBottom: insets.bottom + 24 },
              FloatingShadow,
            ]}
          >
            {handle ? (
              <View
                className="h-1 w-12 rounded-sm bg-disabled"
                style={{ position: "absolute", top: 12, alignSelf: "center" }}
              />
            ) : null}
            {children}
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}