import React from "react";
import { Text, View } from "react-native";
import { useAuth } from "@/src/hooks/useAuth";
import { Screen } from "@/src/components/ui/Screen";
import { Button } from "@/src/components/ui/Button";

export default function HomeScreen() {
  const { session, signOut } = useAuth();

  return (
    <Screen>
      <View className="pt-section-gap pb-section-gap border-b border-border">
        <Text className="text-2xl font-bold text-text-primary">Dashboard</Text>
        <Text className="mt-1 text-sm text-text-secondary">
          {session?.user.email}
        </Text>
      </View>

      <View className="flex-1 items-center justify-center gap-y-2">
        <Text className="text-lg font-semibold text-text-primary">
          ¡Bienvenido! 🎉
        </Text>
        <Text className="text-base text-text-secondary text-center">
          Aquí irá el contenido de tu app
        </Text>
      </View>

      <View className="pb-section-gap">
        <Button label="Cerrar sesión" variant="secondary" onPress={signOut} />
      </View>
    </Screen>
  );
}
