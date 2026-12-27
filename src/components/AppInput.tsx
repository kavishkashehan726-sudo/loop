import { Feather, FeatherIconName } from "@react-native-vector-icons/feather";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

type AppInputProps = TextInputProps & {
  label: string;
  icon: FeatherIconName;
};

export function AppInput({ label, icon, ...rest }: AppInputProps) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputBox}>
        <Feather name={icon} size={20} color="#4e504d" />
        <TextInput style={styles.inputText} {...rest} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, color: "#464f4a", marginBottom: 6 },
  inputBox: {
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
  height: 52,
  backgroundColor: "white",
  borderWidth: 1,
  borderColor: "#e9e9e9",
  borderRadius: 14,
  paddingHorizontal: 16,
  marginBottom: 16,
},
  inputText: { flex: 1 },
});