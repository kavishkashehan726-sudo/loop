import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, Text, View, TextInput, Alert, StyleSheet, } from "react-native";
import { RootStackParamList } from "../types";
import { useState } from "react";
import { AppButton } from "../components/AppButton";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export function SignupScreen({ navigation }: Props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    //Begining of the login validation
    const handleLogin = () => {
        //Validating the email
        if (email.trim() === ""){
            Alert.alert("Missing email", "Please enter your valid email");
            return;
        }

        //Validating the password
        if (password.trim() === "" || password.length < 8){
            Alert.alert("Missing password", "Please enter a valid password");
            return;
        }

        navigation.replace("Home");
    };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>We use your area to show your pickup days.</Text>
      <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="you@email.com"
          autoCapitalize="none"
        />
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="************"
          autoCapitalize="none"
          secureTextEntry
        />
      <AppButton title="Signup" onPress={handleLogin} />
      <Pressable onPress={() => navigation.navigate("Login")}>
            <Text style={styles.link}>Already have an account? Login</Text>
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

  link: {
    textAlign: "center",
    color: "#20895e",
    fontWeight: "bold",
    marginTop: 20,
  }
});