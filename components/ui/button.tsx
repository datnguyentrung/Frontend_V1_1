import * as React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
}

function Button({
  variant = "default",
  size = "default",
  style,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "default" && styles.buttonDefault,
        variant === "destructive" && styles.buttonDestructive,
        variant === "outline" && styles.buttonOutline,
        variant === "secondary" && styles.buttonSecondary,
        variant === "ghost" && styles.buttonGhost,
        variant === "link" && styles.buttonLink,
        size === "default" && styles.sizeDefault,
        size === "sm" && styles.sizeSm,
        size === "lg" && styles.sizeLg,
        size === "icon" && styles.sizeIcon,
        disabled && styles.buttonDisabled,
        style,
      ]}
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      {typeof children === "string" ? (
        <Text
          style={[
            styles.buttonText,
            variant === "default" && styles.buttonTextDefault,
            variant === "destructive" && styles.buttonTextDestructive,
            variant === "outline" && styles.buttonTextOutline,
            variant === "secondary" && styles.buttonTextSecondary,
            variant === "ghost" && styles.buttonTextGhost,
            variant === "link" && styles.buttonTextLink,
            size === "sm" && styles.buttonTextSm,
            disabled && styles.buttonTextDisabled,
          ]}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "transparent",
  },
  buttonDefault: {
    backgroundColor: "#3B82F6",
  },
  buttonDestructive: {
    backgroundColor: "#EF4444",
  },
  buttonOutline: {
    backgroundColor: "white",
    borderColor: "#E5E7EB",
  },
  buttonSecondary: {
    backgroundColor: "#F3F4F6",
  },
  buttonGhost: {
    backgroundColor: "transparent",
    borderColor: "transparent",
  },
  buttonLink: {
    backgroundColor: "transparent",
    borderColor: "transparent",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  sizeDefault: {
    height: 36,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sizeSm: {
    height: 32,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  sizeLg: {
    height: 40,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  sizeIcon: {
    width: 36,
    height: 36,
    padding: 0,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  buttonTextDefault: {
    color: "white",
  },
  buttonTextDestructive: {
    color: "white",
  },
  buttonTextOutline: {
    color: "#374151",
  },
  buttonTextSecondary: {
    color: "#374151",
  },
  buttonTextGhost: {
    color: "#374151",
  },
  buttonTextLink: {
    color: "#3B82F6",
    textDecorationLine: "underline",
  },
  buttonTextSm: {
    fontSize: 12,
  },
  buttonTextDisabled: {
    opacity: 0.5,
  },
});

export { Button };
