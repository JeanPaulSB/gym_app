import React from "react";
import { SafeAreaView, ScrollView, View, ViewProps } from "react-native";

interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  scroll?: boolean;
  centered?: boolean;
}

export function Screen({
  children,
  scroll = false,
  centered = false,
  className = "",
  ...props
}: ScreenProps) {
  const baseClass = `flex-1 bg-surface px-screen-pad`;
  const centerClass = centered ? "justify-center items-center" : "";

  const content = (
    <View
      className={`${baseClass} ${centerClass} ${className}`}
      {...props}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-surface">
      {scroll ? (
        <ScrollView
          contentContainerClassName="flex-grow"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}
