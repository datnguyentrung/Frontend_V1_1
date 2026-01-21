import * as React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

interface TextareaProps extends TextInputProps {
  value?: string;
  onChangeText?: (text: string) => void;
}

function Textarea({ style, ...props }: TextareaProps) {
  return (
    <TextInput
      style={[styles.textarea, style]}
      multiline={true}
      textAlignVertical="top"
      placeholderTextColor="#9CA3AF"
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  textarea: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    minHeight: 100,
    backgroundColor: "white",
    color: "#111827",
  },
});

export { Textarea };
