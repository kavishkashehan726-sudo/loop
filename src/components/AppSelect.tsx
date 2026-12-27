import { Feather } from "@react-native-vector-icons/feather";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View, FlatList } from "react-native";

const councils = [
  "Colombo Municipal Council",
  "Galle Municipal Council",
  "Kandy Municipal Council",
  "Matara Municipal Council",
  "Negombo Municipal Council",
];

type AppSelectProps = {
  value: string;
  onSelect: (council: string) => void;
};

export function AppSelect({ value, onSelect }: AppSelectProps) {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Text style={styles.label}>Local council / area</Text>

      <Pressable style={styles.box} onPress={() => setOpen(true)}>
        <Feather name="map-pin" size={20} color="#4e504d" />
        <Text style={styles.value}>{value === "" ? "Select your council" : value}</Text>
        <Feather name="chevron-down" size={20} color="#4e504d" />
      </Pressable>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.background}>
          <View style={styles.sheet}>
            <FlatList
                  data={councils}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <Pressable
                      style={styles.option}
                      onPress={() => {
                        onSelect(item);
                        setOpen(false);
                      }}>
                    <Text>{item}</Text>
                    </Pressable>
                  )}
                />
            <Pressable onPress={() => setOpen(false)}>
              <Text>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, color: "#464f4a", marginBottom: 6 },
  box: {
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
  value: { flex: 1, color: "#898d8c" },
  background: { 
    flex: 1, 
    justifyContent: "flex-end", 
    backgroundColor: "rgba(0,0,0,0.4)" },
  sheet: { 
    backgroundColor: "white", 
    padding: 20, 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20 },

    option: {
        paddingVertical: 14,
    }
        
});