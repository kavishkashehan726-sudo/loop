import { Feather } from "@react-native-vector-icons/feather";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export function LoadingScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Feather name="refresh-cw" size={36} color="white" />
      </View>
      <Text style={styles.title}>Loop</Text>
      <Text style={styles.subtitle}>Sort smart. Recycle right.</Text>
      <ActivityIndicator size="large" color="#20895e" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f7f4" },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 22,
    backgroundColor: "#20895e",
    justifyContent: "center",
    alignItems: "center",
  },
  title: { fontSize: 32, fontWeight: "bold", color: "#1a231e", marginTop: 16 },
  subtitle: { fontSize: 15, color: "#4e504d", marginBottom: 32 },
});