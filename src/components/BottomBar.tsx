import { Feather, FeatherIconName } from "@react-native-vector-icons/feather";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type BarItemProps = {
  icon: FeatherIconName;
  label: string;
  active?: boolean;
};

function BarItem({ icon, label, active }: BarItemProps) {
  const color = active ? "#20895e" : "#898d8c";

  return (
    <Pressable
      style={styles.item}
      onPress={() => !active && Alert.alert(label, "This screen is coming soon.")}>
      <Feather name={icon} size={22} color={color} />
      <Text style={{ fontSize: 11, color }}>{label}</Text>
    </Pressable>
  );
}

export function BottomBar() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + 8 }]}>
      <BarItem icon="home" label="Home" active />
      <BarItem icon="calendar" label="Schedule" />
      <Pressable style={styles.scan} onPress={() => Alert.alert("Scan", "Scanning is coming soon.")}>
        <Feather name="maximize" size={24} color="white" />
      </Pressable>
      <BarItem icon="map-pin" label="Centres" />
      <BarItem icon="user" label="Profile" />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#e9e9e9",
    paddingTop: 10,
  },
  item: { flex: 1, alignItems: "center", gap: 4 },
  scan: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginTop: -36,
    backgroundColor: "#20895e",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
});