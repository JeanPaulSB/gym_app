import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
} from "react-native";

type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";

interface ButtonProps extends PressableProps {
  label: string;
  variant?: ButtonVariant;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const variantStyles: Record<
  ButtonVariant,
  { container: string; text: string; indicator: string }
> = {
  primary: {
    container: "bg-brand active:bg-brand-dark",
    text: "text-text-inverse font-semibold",
    indicator: "#ffffff",
  },
  secondary: {
    container: "bg-surface-overlay active:bg-surface-raised border border-border",
    text: "text-text-primary font-semibold",
    indicator: "#171717",
  },
  ghost: {
    container: "bg-transparent active:bg-surface-overlay",
    text: "text-brand font-medium",
    indicator: "#6366f1",
  },
  destructive: {
    container: "bg-error active:opacity-80",
    text: "text-text-inverse font-semibold",
    indicator: "#ffffff",
  },
};

export function Button({
  label,
  variant = "primary",
  isLoading = false,
  fullWidth = true,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  const styles = variantStyles[variant];
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      disabled={isDisabled}
      className={`
        flex-row items-center justify-center
        rounded-pill
        py-input-y px-input-x
        ${fullWidth ? "w-full" : "self-start"}
        ${styles.container}
        ${isDisabled ? "opacity-50" : ""}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={styles.indicator} size="small" />
      ) : (
        <Text className={`text-base ${styles.text}`}>{label}</Text>
      )}
    </Pressable>
  );
}
