import React, { forwardRef, useState } from "react";
import { TextInput, TextInputProps, Text, View } from "react-native";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, error, className = "", ...props },
  ref,
) {
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error
    ? "border-error"
    : isFocused
      ? "border-border-focus"
      : "border-border";

  return (
    <View className="gap-y-1.5">
      {label && (
        <Text className="text-sm font-medium text-text-secondary">{label}</Text>
      )}
      <View
        className={`
          flex-row items-center
          bg-surface-raised
          border rounded-token
          px-input-x py-input-y
          ${borderColor}
          ${className}
        `}
      >
        <TextInput
          ref={ref}
          className="flex-1 text-base leading-tight text-text-primary"
          placeholderTextColor="#a3a3a3"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && <Text className="text-sm text-error">{error}</Text>}
    </View>
  );
});
