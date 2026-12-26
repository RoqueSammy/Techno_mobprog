import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const STORAGE_KEY = "trail-it:saved-places";

type SavedPlacesContextValue = {
  savedIds: number[];
  isLoaded: boolean;
  toggleSaved: (id: number) => void;
};

const SavedPlacesContext = createContext<SavedPlacesContextValue | null>(null);

export function SavedPlacesProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const parsed: unknown = stored ? JSON.parse(stored) : [];
        if (active && Array.isArray(parsed)) {
          setSavedIds([...new Set(parsed.filter((id): id is number => Number.isInteger(id)))]);
        }
      } catch (error) {
        console.warn("Could not load saved places", error);
      } finally {
        if (active) setIsLoaded(true);
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds)).catch((error: unknown) => {
      console.warn("Could not save places", error);
    });
  }, [savedIds, isLoaded]);

  function toggleSaved(id: number) {
    if (!isLoaded) return;
    setSavedIds((current) => current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id]);
  }

  return (
    <SavedPlacesContext.Provider value={{ savedIds, isLoaded, toggleSaved }}>
      {children}
    </SavedPlacesContext.Provider>
  );
}

export function useSavedPlaces() {
  const context = useContext(SavedPlacesContext);
  if (!context) throw new Error("useSavedPlaces requires SavedPlacesProvider");
  return context;
}
