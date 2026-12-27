import { Feather } from "@react-native-vector-icons/feather";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { AppButton } from "../components/AppButton";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

const slides = [
  {
    id: "1",
    image: require("../../assets/welcome1.png"),
    title: "Sort smart.\nRecycle right.",
    text: "Find the correct bin for everything you throw away.",
  },
  {
    id: "2",
    image: require("../../assets/welcome2.png"),
    title: "Never miss\na pickup.",
    text: "Know your collection days and when the truck is near.",
  },
  {
    id: "3",
    image: require("../../assets/welcome3.png"),
    title: "Recycle and\nearn points.",
    text: "Find recycling centres near you and earn eco points.",
  },
];

export function WelcomeScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const [current, setCurrent] = useState(0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Feather name="refresh-cw" size={20} color="white" />
        </View>
        <Text style={styles.brand}>Loop</Text>
        <Pressable onPress={() => navigation.navigate("Login")}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <FlatList
        style={{ flexGrow: 0 }}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          setCurrent(Math.round(event.nativeEvent.contentOffset.x / width));
        }}
        renderItem={({ item }) => (
          <View style={{ width, paddingHorizontal: 20 }}>
            <Image source={item.image} style={[styles.image, { height: height * 0.38 }]} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.dots}>
        {slides.map((slide, index) => (
          <View key={slide.id} style={[styles.dot, index === current && styles.activeDot]} />
        ))}
      </View>

      <View style={styles.buttons}>
        <AppButton title="Get started" onPress={() => navigation.navigate("Signup")} />
        <AppButton
          title="I already have an account"
          outline
          onPress={() => navigation.navigate("Login")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, paddingTop: 50, paddingBottom: 60, backgroundColor: "#f5f7f4" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: "#20895e",
    justifyContent: "center",
    alignItems: "center",
  },
  brand: { flex: 1, fontSize: 22, fontWeight: "bold", color: "#1a231e" },
  skip: { fontSize: 15, color: "#4e504d" },
  image: { width: "100%", borderRadius: 28, marginBottom: 20 },
  title: { fontSize: 30, fontWeight: "bold", color: "#1a231e" },
  text: { fontSize: 15, lineHeight: 22, color: "#4e504d", marginTop: 8 },
  dots: { flexDirection: "row", gap: 6, paddingHorizontal: 20, marginTop: 16 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#c5d3cb" },
  activeDot: { width: 24, backgroundColor: "#20895e" },
  buttons: { paddingHorizontal: 20, marginTop: 50 },
});