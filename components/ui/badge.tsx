import * as React from "react";
import { StyleSheet, Text, View, ViewProps } from "react-native";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

interface BadgeProps extends ViewProps {
  variant?: BadgeVariant;
  children?: React.ReactNode;
}

function Badge({ variant = "default", style, children, ...props }: BadgeProps) {
  return (
    <View
      style={[
        styles.badge,
        variant === "default" && styles.badgeDefault,
        variant === "secondary" && styles.badgeSecondary,
        variant === "destructive" && styles.badgeDestructive,
        variant === "outline" && styles.badgeOutline,
        style,
      ]}
      {...props}
    >
      {typeof children === "string" ? (
        <Text
          style={[
            styles.badgeText,
            variant === "default" && styles.badgeTextDefault,
            variant === "secondary" && styles.badgeTextSecondary,
            variant === "destructive" && styles.badgeTextDestructive,
            variant === "outline" && styles.badgeTextOutline,
          ]}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  badgeDefault: {
    borderColor: "transparent",
    backgroundColor: "#3B82F6",
  },
  badgeSecondary: {
    borderColor: "transparent",
    backgroundColor: "#F3F4F6",
  },
  badgeDestructive: {
    borderColor: "transparent",
    backgroundColor: "#EF4444",
  },
  badgeOutline: {
    borderColor: "#E5E7EB",
    backgroundColor: "transparent",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
  },
  badgeTextDefault: {
    color: "white",
  },
  badgeTextSecondary: {
    color: "#374151",
  },
  badgeTextDestructive: {
    color: "white",
  },
  badgeTextOutline: {
    color: "#374151",
  },
});

export { Badge };
