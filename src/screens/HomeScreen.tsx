import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { RootStackParamList } from "../types";
import { Feather, FeatherIconName } from "@react-native-vector-icons/feather";
import { BottomBar } from "../components/BottomBar";
import { useState } from "react";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;
type QuickAction = {
  id: string;
  title: string;
  subtitle: string;
  icon: FeatherIconName;
  color: string;
  background: string;
};

const quickActions: QuickAction[] = [
  {
    id: "1",
    title: "Scan an item",
    subtitle: "Find the right bin",
    icon: "maximize",
    color: "#20895e",
    background: "#e6f1e9",
  },
  {
    id: "2",
    title: "Special pickup",
    subtitle: "E-waste, furniture",
    icon: "truck",
    color: "#e8812a",
    background: "#f7ebdf",
  },
  {
    id: "3",
    title: "Recycling centres",
    subtitle: "Sell recyclables",
    icon: "map-pin",
    color: "#2f7fd6",
    background: "#dcecfb",
  },
  {
    id: "4",
    title: "Report dumping",
    subtitle: "Keep streets clean",
    icon: "flag",
    color: "#8a4fc7",
    background: "#eee7f9",
  },
];

export function HomeScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);

  const handleTrack = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Track live", "Your truck is 3 stops away.");
    }, 1500);
  };
  const handleLogout = () => {
    Alert.alert("Log out", "Do you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", onPress: () => navigation.replace("Login") },
    ]);
  };
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Pressable style={styles.avatar} onPress={handleLogout}>
            <Feather name="user" size={22} color="#20895e" />
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>Shehan Kavishka</Text>
          </View>

          <Pressable
            style={styles.bell}
            onPress={() =>
              Alert.alert("Notifications", "You have no new notifications.")
            }
          >
            <Feather name="bell" size={20} color="#1a231e" />
            <View style={styles.bellDot} />
          </Pressable>
        </View>
        //Creating the top card of the dashboard
        <View style={styles.card}>
          <View style={[styles.circle, { top: -50, right: -40 }]} />
          <View style={[styles.circle, { bottom: -70, right: -40 }]} />
          <View style={styles.truckIcon}>
            <Feather name="truck" size={22} color="white" />
          </View>
          <Text style={styles.cardLabel}>NEXT PICKUP</Text>
          <Text style={styles.cardTitle}>Today · 7:10 AM</Text>
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <View style={[styles.dot, { backgroundColor: "#a8e6c1" }]} />
              <Text style={styles.tagText}>Organic</Text>
            </View>
            <View style={styles.tag}>
              <View style={[styles.dot, { backgroundColor: "#ffd3a8" }]} />
              <Text style={styles.tagText}>Plastic</Text>
            </View>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardText}>Truck is 3 stops away</Text>

            <Pressable
              style={styles.trackButton}
              onPress={handleTrack}
              disabled={loading}
            >
              <Text style={styles.trackText}>Track live</Text>
              {loading ? (
                <ActivityIndicator size="small" color="#20895e" />
              ) : (
                <Feather name="chevron-right" size={18} color="#20895e" />
              )}
            </Pressable>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <FlatList
          style={{ flexGrow: 0 }}
          data={quickActions}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.actionRow}
          renderItem={({ item }) => (
            <Pressable
              style={styles.actionCard}
              onPress={() =>
                Alert.alert(item.title, "This feature is coming soon.")
              }
            >
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: item.background },
                ]}
              >
                <Feather name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={styles.actionTitle}>{item.title}</Text>
              <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
            </Pressable>
          )}
        />
        <Pressable
          //Adding the eco card to the dashboard
          style={styles.ecoCard}
          onPress={() => Alert.alert("Eco points", "Rewards are coming soon.")}
        >
          <View style={styles.ecoIcon}>
            <Feather name="feather" size={22} color="#b8860b" />
          </View>

          <View style={styles.ecoInfo}>
            <Text style={styles.actionTitle}>1,240 eco points</Text>
            <View style={styles.track}>
              <View style={styles.bar} />
            </View>
            <Text style={styles.actionSubtitle}>Silver level in 260 pts</Text>
          </View>

          <Feather name="chevron-right" size={20} color="#898d8c" />
        </Pressable>
      </ScrollView>
      <BottomBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#f5f7f4",
  },
  greeting: { fontSize: 14, color: "#4e504d" },
  name: { fontSize: 22, fontWeight: "bold", color: "#1a231e" },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e1f3e8",
    justifyContent: "center",
    alignItems: "center",
  },
  bell: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e9e9e9",
    justifyContent: "center",
    alignItems: "center",
  },
  bellDot: {
    position: "absolute",
    top: 9,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#e0453a",
  },
  card: {
    backgroundColor: "#20895e",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    overflow: "hidden",
  },
  cardLabel: { color: "white", fontSize: 12, letterSpacing: 1 },
  cardTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 6,
  },
  cardText: { color: "white", fontSize: 13 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  trackButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "white",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  trackText: { color: "#20895e", fontWeight: "bold" },
  tagRow: { flexDirection: "row", gap: 8, marginTop: 6 },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  tagText: { color: "white", fontSize: 13 },

  //Styling the card
  circle: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  truckIcon: {
    position: "absolute",
    top: 18,
    right: 18,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },

  //Styling four card sections.
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1a231e",
    marginBottom: 12,
  },
  actionRow: { gap: 10, marginBottom: 10 },
  actionCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 18,
    padding: 14,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  actionTitle: { fontSize: 14, fontWeight: "bold", color: "#1a231e" },
  actionSubtitle: { fontSize: 12, color: "#4e504d" },

  //Styling the eco card
  ecoCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "white",
    borderRadius: 18,
    padding: 16,
    marginTop: 10,
  },
  ecoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fcf0d8",
    justifyContent: "center",
    alignItems: "center",
  },
  ecoInfo: { flex: 1 },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#e5ebe7",
    marginVertical: 6,
  },
  bar: { width: "83%", height: 8, borderRadius: 4, backgroundColor: "#f3b93b" },
});
