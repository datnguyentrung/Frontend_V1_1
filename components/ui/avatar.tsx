import * as React from "react";
import {
  Image,
  ImageProps,
  StyleSheet,
  Text,
  View,
  ViewProps,
} from "react-native";

interface AvatarProps extends ViewProps {
  children?: React.ReactNode;
}

function Avatar({ style, children, ...props }: AvatarProps) {
  return (
    <View style={[styles.avatar, style]} {...props}>
      {children}
    </View>
  );
}

interface AvatarImageProps extends ImageProps {
  source: { uri: string } | number;
}

function AvatarImage({ style, source, ...props }: AvatarImageProps) {
  return (
    <Image style={[styles.avatarImage, style]} source={source} {...props} />
  );
}

interface AvatarFallbackProps extends ViewProps {
  children?: React.ReactNode;
}

function AvatarFallback({ style, children, ...props }: AvatarFallbackProps) {
  return (
    <View style={[styles.avatarFallback, style]} {...props}>
      {typeof children === "string" ? (
        <Text style={styles.fallbackText}>{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    position: "relative",
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarFallback: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E5E7EB",
  },
  fallbackText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B7280",
  },
});

export { Avatar, AvatarFallback, AvatarImage };
