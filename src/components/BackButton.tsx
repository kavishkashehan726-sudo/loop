import { Feather } from "@react-native-vector-icons/feather";
import { Pressable, StyleSheet } from "react-native";

type BackButtonProps = {
  onPress: () => void;
};

export function BackButton({ onPress }: BackButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Feather name="chevron-left" size={24} color="#1a231e" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e9e9e9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
});