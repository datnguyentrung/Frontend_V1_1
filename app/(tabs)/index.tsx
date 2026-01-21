import { Dashboard } from "@/components/feature/Dashboard";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [showToast, setShowToast] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Hàm xử lý khi bấm vào lớp học để sang trang chi tiết
  const handleClassClick = (id: string) => {
    router.push({ pathname: "/class-detail/[id]", params: { id } });
  };

  // Animation cho toast notification
  useEffect(() => {
    // Fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Fade out sau 2 giây
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowToast(false);
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Toast Notification */}
      {showToast && (
        <Animated.View
          style={[
            styles.toast,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Ionicons name="checkmark-circle" size={20} color="white" />
          <Text style={styles.toastText}>Chào mừng đến Dashboard!</Text>
        </Animated.View>
      )}

      {/* ParallaxScrollView with Dashboard */}
      <ParallaxScrollView
        headerBackgroundColor={{ light: "#10B981", dark: "#059669" }}
        headerImage={
          <View style={styles.headerContent}>
            <Ionicons name="school" size={80} color="white" />
            <Text style={styles.headerTitle}>Quản lý điểm danh</Text>
            <Text style={styles.headerSubtitle}>
              Hệ thống theo dõi học sinh
            </Text>
          </View>
        }
      >
        <Dashboard onClassClick={handleClassClick} />
      </ParallaxScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    top: 60,
    left: 20,
    right: 20,
    backgroundColor: "#10B981",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    zIndex: 1000,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  toastText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  headerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
  },
  headerTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 16,
  },
  headerSubtitle: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: 16,
    marginTop: 8,
  },
});
