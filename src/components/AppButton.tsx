import { Pressable, StyleSheet, Text } from "react-native";

type AppButtonProps = {
  title: string;
  onPress: () => void;
  outline?: boolean;
};

export function AppButton({ title, onPress, outline }: AppButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        outline && styles.outline,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <Text style={[styles.text, outline && styles.outlineText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    backgroundColor: "#20895e",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  pressed: { opacity: 0.7 },
  text: { color: "white", fontSize: 16, fontWeight: "bold" },
  outline: { backgroundColor: "white", borderWidth: 1, borderColor: "#e9e9e9" },
  outlineText: { color: "#1a231e" },
});