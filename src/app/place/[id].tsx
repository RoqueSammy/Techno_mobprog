import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSavedPlaces } from "@/contexts/saved-places";
import { IMPORTANT_LOCATIONS } from "@/constants/importantLocations";

export default function PlaceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { savedIds, isLoaded, toggleSaved } = useSavedPlaces();
  const place = IMPORTANT_LOCATIONS.find((item) => item.id === Number(id));
  const photos = place?.galleryImages?.length
    ? place.galleryImages
    : place?.image ? [place.image] : [];

  return (
    <SafeAreaView style={styles.page}>
      <Pressable style={styles.back} onPress={() => router.canGoBack() ? router.back() : router.replace("/")}>
        <Text style={styles.accent}>‹ Back</Text>
      </Pressable>
      {!place ? (
        <Text style={styles.text}>Place not found.</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.category}>{place.category}</Text>
          <Text style={styles.title}>{place.name}</Text>
          <Text style={styles.text}>{place.building}</Text>
          {photos.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gallery}>
              {photos.map((photo, index) => (
                <Image key={`${photo}-${index}`} source={photo} style={styles.photo} />
              ))}
            </ScrollView>
          ) : <Text style={styles.text}>No photos available.</Text>}
          <Text style={styles.heading}>About this place</Text>
          <Text style={styles.text}>{place.description}</Text>
          <View style={styles.actions}>
            <Pressable
              style={styles.button}
              disabled={!isLoaded}
              onPress={() => toggleSaved(place.id)}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>{savedIds.includes(place.id) ? "Remove from saved" : "Save place"}</Text>
            </Pressable>
            <Pressable
              style={styles.button}
              onPress={() => router.dismissTo({ pathname: "/", params: { placeId: String(place.id) } })}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Show on map</Text>
            </Pressable>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#1D1D1D" },
  back: { padding: 16 },
  accent: { color: "#FFC900", fontSize: 16, fontWeight: "700" },
  content: { padding: 16, gap: 12 },
  category: { color: "#FFC900", fontWeight: "700" },
  title: { color: "#F2F2F2", fontSize: 26, fontWeight: "700" },
  text: { color: "#BDBDBD", fontSize: 15, paddingHorizontal: 0 },
  heading: { color: "#F2F2F2", fontSize: 19, fontWeight: "700", marginTop: 8 },
  gallery: { flexGrow: 0, marginVertical: 8 },
  photo: { width: 240, height: 160, borderRadius: 12, marginRight: 10 },
  actions: { gap: 10, marginTop: 12 },
  button: { backgroundColor: "#FFC900", padding: 14, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#111111", fontWeight: "700" },
});
