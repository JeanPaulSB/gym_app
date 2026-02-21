import React, { useRef, useState } from "react";
import { TextInput, Text, View, Pressable, Alert } from "react-native";
import { Link, router } from "expo-router";
import { useAuth } from "@/src/hooks/useAuth";
import { Screen } from "@/src/components/ui/Screen";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { AgePicker } from "@/src/components/ui/AgePicker";

export default function SignupScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  async function handleSignup() {
    if (!name || age == null || !email || !password) {
      setError("Todos los campos son requeridos.");
      return;
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    setError(null);
    setIsLoading(true);
    const authError = await signUp(email, password, name, age);
    setIsLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      Alert.alert(
        "Revisa tu email",
        "Te enviamos un enlace de confirmación. Verifica tu email antes de iniciar sesión.",
        [{ text: "OK", onPress: () => router.replace("/(auth)/login") }]
      );
    }
  }

  return (
    <Screen centered scroll>
      <View className="mb-section-gap items-center">
        <Text className="text-3xl font-bold text-text-primary">
          Crear cuenta
        </Text>
        <Text className="mt-2 text-base text-text-secondary text-center">
          Empieza gratis hoy
        </Text>
      </View>

      <View className="gap-y-4 w-full">
        <Input
          label="Nombre"
          placeholder="Tu nombre"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          textContentType="name"
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
        />
        <AgePicker
          label="Edad"
          value={age}
          onChange={setAge}
        />
        <Input
          ref={emailRef}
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
          placeholder="Mínimo 8 caracteres"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textContentType="newPassword"
          returnKeyType="done"
          onSubmitEditing={handleSignup}
        />

        {error && (
          <View className="bg-error-subtle rounded-token px-input-x py-3">
            <Text className="text-sm text-error">{error}</Text>
          </View>
        )}

        <Button
          label="Crear cuenta"
          onPress={handleSignup}
          isLoading={isLoading}
          className="mt-2"
        />
      </View>

      <View className="mt-section-gap flex-row justify-center">
        <Text className="text-text-secondary">¿Ya tienes cuenta? </Text>
        <Link href="/(auth)/login" asChild>
          <Pressable>
            <Text className="text-brand font-semibold">Iniciar sesión</Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}
