import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSavedPlaces } from "@/contexts/saved-places";
import { IMPORTANT_LOCATIONS } from "@/constants/importantLocations";

export default function SavedPlacesScreen() {
  const { savedIds, isLoaded, toggleSaved } = useSavedPlaces();
  const places = IMPORTANT_LOCATIONS.filter((place) => savedIds.includes(place.id));

  return (
    <SafeAreaView style={styles.page}>
      <Pressable style={styles.back} onPress={() => router.canGoBack() ? router.back() : router.replace("/")}>
        <Text style={styles.accent}>‹ Back</Text>
      </Pressable>
      <Text style={styles.title}>Saved Places</Text>
      {!isLoaded ? <Text style={styles.message}>Loading saved places...</Text> : (
        <FlatList
          data={places}
          keyExtractor={(place) => String(place.id)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.message}>No saved places yet. Open a place on the map and save it from its details.</Text>}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Pressable
                style={styles.place}
                onPress={() => router.push({ pathname: "/place/[id]", params: { id: String(item.id) } })}
                accessibilityRole="button"
              >
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.message}>{item.building}</Text>
              </Pressable>
              <Pressable style={styles.remove} onPress={() => toggleSaved(item.id)} accessibilityRole="button">
                <Text style={styles.accent}>Remove</Text>
              </Pressable>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#1D1D1D" },
  back: { padding: 16 },
  accent: { color: "#FFC900", fontSize: 15, fontWeight: "700" },
  title: { color: "#F2F2F2", fontSize: 26, fontWeight: "700", paddingHorizontal: 16 },
  list: { padding: 16, gap: 10 },
  row: { flexDirection: "row", alignItems: "center", backgroundColor: "#292929", borderRadius: 12 },
  place: { flex: 1, padding: 14, gap: 4 },
  name: { color: "#F2F2F2", fontSize: 17, fontWeight: "700" },
  message: { color: "#BDBDBD", fontSize: 14 },
  remove: { padding: 14 },
});
