import * as React from "react";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";

interface CardProps {
  children?: React.ReactNode;
  style?: ViewStyle;
}

function Card({ style, ...props }: CardProps) {
  return <View style={[styles.card, style]} {...props} />;
}

function CardHeader({ style, ...props }: CardProps) {
  return <View style={[styles.cardHeader, style]} {...props} />;
}

interface CardTitleProps {
  children?: React.ReactNode;
  style?: TextStyle;
}

function CardTitle({ style, ...props }: CardTitleProps) {
  return <Text style={[styles.cardTitle, style]} {...props} />;
}

function CardDescription({ style, ...props }: CardTitleProps) {
  return <Text style={[styles.cardDescription, style]} {...props} />;
}

function CardAction({ style, ...props }: CardProps) {
  return <View style={[styles.cardAction, style]} {...props} />;
}

function CardContent({ style, ...props }: CardProps) {
  return <View style={[styles.cardContent, style]} {...props} />;
}

function CardFooter({ style, ...props }: CardProps) {
  return <View style={[styles.cardFooter, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    gap: 24,
  },
  cardHeader: {
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 24,
    color: "#000000",
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: "#737373",
  },
  cardAction: {
    position: "absolute",
    right: 24,
    top: 24,
  },
  cardContent: {
    paddingHorizontal: 24,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
