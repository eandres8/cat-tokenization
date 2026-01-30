import { Stack } from "expo-router";

import { DIProvider } from "@/src/context/diContext";
import "../global.css";

export default function RootLayout() {
  return (
    <DIProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "Gatos",
            headerStyle: { backgroundColor: "#810081" },
            headerTintColor: "#FFFFFF",
          }}
        />
      </Stack>
    </DIProvider>
  );
}
