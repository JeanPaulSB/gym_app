import React, { useRef, useState } from "react";
import { TextInput, Text, View, Pressable } from "react-native";
import { Link, router } from "expo-router";
import { useAuth } from "@/src/hooks/useAuth";
import { Screen } from "@/src/components/ui/Screen";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const passwordRef = useRef<TextInput>(null);

  async function handleLogin() {
    if (!email || !password) {
      setError("Por favor ingresa tu email y contraseña.");
      return;
    }
    setError(null);
    setIsLoading(true);
    const authError = await signIn(email, password);
    setIsLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      router.replace("/(app)/home");
    }
  }

  return (
    <Screen centered scroll>
      <View className="mb-section-gap items-center">
        <Text className="text-3xl font-bold text-text-primary">
          Bienvenido de vuelta
        </Text>
        <Text className="mt-2 text-base text-text-secondary text-center">
          Inicia sesión para continuar
        </Text>
      </View>

      <View className="gap-y-4 w-full">
        <Input
          label="Email"
          placeholder="tu@email.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        <Input
          ref={passwordRef}
          label="Contraseña"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />

        {error && (
          <View className="bg-error-subtle rounded-token px-input-x py-3">
            <Text className="text-sm text-error">{error}</Text>
          </View>
        )}

        <Button
          label="Iniciar sesión"
          onPress={handleLogin}
          isLoading={isLoading}
          className="mt-2"
        />
      </View>

      <View className="mt-section-gap flex-row justify-center">
        <Text className="text-text-secondary">¿No tienes cuenta? </Text>
        <Link href="/(auth)/signup" asChild>
          <Pressable>
            <Text className="text-brand font-semibold">Regístrate</Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}
