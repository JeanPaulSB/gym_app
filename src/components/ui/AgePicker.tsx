import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  FlatList,
  ListRenderItemInfo,
} from "react-native";

const AGES = Array.from({ length: 111 }, (_, i) => i + 10); // 10–120
const ITEM_HEIGHT = 52;

interface AgePickerProps {
  label?: string;
  value: number | null;
  onChange: (age: number) => void;
  error?: string;
}

export function AgePicker({ label, value, onChange, error }: AgePickerProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number>(value ?? 25);
  const listRef = useRef<FlatList>(null);

  function handleOpen() {
    setSelected(value ?? 25);
    setOpen(true);
    // scroll to current value after modal renders
    setTimeout(() => {
      const idx = AGES.indexOf(value ?? 25);
      if (idx >= 0) {
        listRef.current?.scrollToIndex({ index: idx, animated: false, viewPosition: 0.5 });
      }
    }, 100);
  }

  function confirm() {
    onChange(selected);
    setOpen(false);
  }

  const borderColor = error ? "border-error" : "border-border";

  function renderItem({ item }: ListRenderItemInfo<number>) {
    const isSelected = item === selected;
    return (
      <Pressable
        style={{ height: ITEM_HEIGHT }}
        className={`justify-center items-center ${isSelected ? "bg-brand/10" : ""}`}
        onPress={() => setSelected(item)}
      >
        <Text
          className={
            isSelected
              ? "text-lg font-semibold text-brand"
              : "text-base text-text-primary"
          }
        >
          {item} años
        </Text>
      </Pressable>
    );
  }

  return (
    <View className="gap-y-1.5">
      {label && (
        <Text className="text-sm font-medium text-text-secondary">{label}</Text>
      )}

      <Pressable
        onPress={handleOpen}
        className={`
          flex-row items-center justify-between
          bg-surface-raised border rounded-token
          px-input-x py-input-y
          ${borderColor}
        `}
      >
        <Text
          className={
            value == null
              ? "text-base text-text-tertiary"
              : "text-base text-text-primary"
          }
        >
          {value == null ? "Selecciona tu edad" : `${value} años`}
        </Text>
        <Text className="text-text-secondary text-base">▾</Text>
      </Pressable>

      {error && <Text className="text-sm text-error">{error}</Text>}

      <Modal
        visible={open}
        transparent
        animationType="slide"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable
          className="flex-1 bg-black/40"
          onPress={() => setOpen(false)}
        />
        <View className="bg-surface-raised">
          {/* Toolbar */}
          <View className="flex-row justify-between items-center px-screen-pad py-3 border-b border-border">
            <Pressable onPress={() => setOpen(false)}>
              <Text className="text-base text-text-secondary">Cancelar</Text>
            </Pressable>
            <Pressable onPress={confirm}>
              <Text className="text-base text-brand font-semibold">Listo</Text>
            </Pressable>
          </View>

          {/* List */}
          <FlatList
            ref={listRef}
            data={AGES}
            keyExtractor={(item) => String(item)}
            renderItem={renderItem}
            getItemLayout={(_, index) => ({
              length: ITEM_HEIGHT,
              offset: ITEM_HEIGHT * index,
              index,
            })}
            style={{ height: ITEM_HEIGHT * 5 }}
            showsVerticalScrollIndicator={false}
            initialScrollIndex={Math.max(0, AGES.indexOf(selected))}
          />
        </View>
      </Modal>
    </View>
  );
}
