import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, Text, View, TextInput, Alert, StyleSheet, ScrollView} from "react-native";
import { RootStackParamList } from "../types";
import { useState } from "react";
import { AppButton } from "../components/AppButton";
import Feather from "@react-native-vector-icons/feather";
import { AppInput } from "../components/AppInput";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export function SignupScreen({ navigation }: Props) {
    const [fullName, setFullName] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [council, setCouncil] = useState("");
    const [password, setPassword] = useState("");

    //Begining of the login validation
    const handleSignup = () => {
        //Validating the full name
        if (fullName.trim() === "") {
            Alert.alert("Missing name", "Please enter your full name.");
            return;
        }
        //Validating the mobile number
        if (mobile.trim() === "") {
            Alert.alert("Missing mobile number", "Please enter your mobile number.");
            return;
        }
        //Validating the email
        if (email.trim() === ""){
            Alert.alert("Missing email", "Please enter your valid email");
            return;
        }
        //Validating the council/area
        if (council.trim() === ""){
            Alert.alert("Missing council/area", "Please enter your council or area");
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
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>We use your area to show your pickup days.</Text>
        <AppInput
          label="Full name"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Shehan Kavishka"
          icon="user"
        />
        <AppInput
          label="Mobile number"
          value={mobile}
          onChangeText={setMobile}
          placeholder="123-456-7890"
          icon="phone"
        />
        <AppInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@email.com"
          icon="mail"
          keyboardType="email-address"
        />
        <AppInput
          label="Local council/area"
          value={council}
          onChangeText={setCouncil}
          placeholder="Enter your council or area"
          icon="map-pin"      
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
      <AppButton title="Signup" onPress={handleSignup} />
      <Pressable onPress={() => navigation.navigate("Login")}>
            <Text style={styles.link}>Already have an account? Login</Text>
      </Pressable>
    </ScrollView>
  );
}

  const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f5f7f4",
    },

    title: { fontSize: 30, fontWeight: "bold", color: "#1a231e" },
    subtitle: { fontSize: 15, color: "#4e504d", marginBottom: 24 },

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
  },

});