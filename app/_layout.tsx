import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack, useRouter } from "expo-router";
import { Pressable } from "react-native";

import { DIProvider } from "@/src/context/diContext";
import "../global.css";

export default function RootLayout() {
  const router = useRouter();

  return (
    <DIProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "Gatos",
            headerStyle: { backgroundColor: "#810081" },
            headerTintColor: "#FFFFFF",
            headerRight: () => (
              <Pressable onPress={() => router.push("/favorites")}>
                {({ pressed }) => (
                  <Ionicons
                    name="heart"
                    size={24}
                    color={pressed ? "gray" : "white"}
                    className="mr-4"
                  />
                )}
              </Pressable>
            ),
          }}
        />
        <Stack.Screen
          name="favorites"
          options={{
            title: "Gatos Favoritos",
            headerStyle: { backgroundColor: "#810081" },
            headerTintColor: "#FFFFFF",
          }}
        />
      </Stack>
    </DIProvider>
  );
}
