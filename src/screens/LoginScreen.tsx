import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Pressable,
  Text,
  View,
  TextInput,
  Alert,
  StyleSheet,
  Image,
} from "react-native";
import { RootStackParamList } from "../types";
import { useState } from "react";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { BackButton } from "../components/BackButton";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //Begining of the login validation
  const handleLogin = () => {
    //Validating the email
    if (email.trim() === "") {
      Alert.alert("Missing email", "Please enter your valid email");
      return;
    }

    //Validating the password
    if (password.trim() === "" || password.length < 8) {
      Alert.alert("Invalid password", "Password must be at least 8 characters long!");
      return;
    }

    navigation.replace("Home");
  };
  return (
    <View style={styles.container}>
      <BackButton onPress={() => navigation.popTo("Welcome")} />

      <View style={styles.brandRow}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />
        <Text style={styles.brand}>Loop</Text>
      </View>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Login to see your next pickup</Text>
      <AppInput
        label="Email or mobile number"
        value={email}
        onChangeText={setEmail}
        placeholder="you@email.com"
        autoCapitalize="none"
        icon="mail"
      />
      <AppInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="************"
        autoCapitalize="none"
        secureTextEntry
        icon="lock"
      />
      <Pressable
        onPress={() =>
          Alert.alert("Forgot password", "Password reset is coming soon.")
        }
      >
        <Text style={styles.forgot}>Forgot password?</Text>
      </Pressable>
      <AppButton title="Login" onPress={handleLogin} />
      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.line} />
      </View>
      <AppButton
        title="Continue with Google"
        outline
        onPress={() =>
          Alert.alert("Google login", "Google login is coming soon.")
        }
      />
      <Pressable
        style={styles.bottomRow}
        onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.bottomText}>New to Loop?</Text>
        <Text style={styles.link}>Create an account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f7f4",
    paddingBottom: 70,
  },

  title: { fontSize: 30, fontWeight: "bold", color: "#1a231e" },
  subtitle: { fontSize: 15, color: "#4e504d", marginBottom: 24 },
  label: { fontSize: 13, color: "#464f4a", marginBottom: 6 },

  input: {
    height: 52,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e9e9e9",
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  logo: { width: 32, height: 32 },
  brand: { fontSize: 18, fontWeight: "bold", color: "#1a231e" },
  forgot: {
    color: "#20895e",
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 12,
  },
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginVertical: 14,
  },
  line: { flex: 1, height: 1, backgroundColor: "#dde3df" },
  orText: { color: "#898d8c", fontSize: 13 },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: "auto",
  },
  bottomText: { color: "#4e504d" },
  link: { color: "#20895e", fontWeight: "bold" },
});
