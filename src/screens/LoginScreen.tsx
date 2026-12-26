import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button, Text, View, TextInput } from "react-native";
import { RootStackParamList } from "../types";
import { useState } from "react";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Email or mobile number</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@email.com"
          autoCapitalize="none"
        />
        <Text>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="************"
          autoCapitalize="none"
          secureTextEntry
        />
      <Button title="Login" onPress={() => navigation.navigate("Home")} />
      <Button title="Create an account" onPress={() => navigation.navigate("Signup")} />
    </View>
  );
}