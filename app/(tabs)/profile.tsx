import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logoutUser, selectUser } from "@/store/slices/authSlice";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Award,
  ChevronRight,
  LogOut,
  Mail,
  MapPin,
  Phone,
} from "lucide-react-native";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const profileSections = [
  {
    title: "Thông tin cá nhân",
    items: [
      { icon: Mail, label: "Email", value: "hlv.nguyenvana@example.com" },
      { icon: Phone, label: "Số điện thoại", value: "0901 234 567" },
      { icon: MapPin, label: "Cơ sở chính", value: "CS 1 - Quận 1" },
    ],
  },
  {
    title: "Thành tích",
    items: [
      { icon: Award, label: "Kinh nghiệm", value: "5 năm" },
      { icon: Award, label: "Chứng chỉ", value: "AFC Pro, UEFA B" },
    ],
  },
];

const settingsItems = [
  { id: "notifications", label: "Thông báo", icon: ChevronRight },
  { id: "language", label: "Ngôn ngữ", icon: ChevronRight },
  { id: "privacy", label: "Quyền riêng tư", icon: ChevronRight },
  { id: "about", label: "Về ứng dụng", icon: ChevronRight },
];

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector(selectUser);

  const handleLogout = () => {
    Alert.alert("Xác nhận đăng xuất", "Bạn có chắc chắn muốn đăng xuất?", [
      {
        text: "Hủy",
        style: "cancel",
      },
      {
        text: "Đăng xuất",
        style: "destructive",
        onPress: async () => {
          try {
            await dispatch(logoutUser()).unwrap();
            router.replace("/login");
          } catch (error) {
            console.error("Logout error:", error);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.maxWidth}>
        {/* Header with Avatar */}
        <LinearGradient
          colors={["#dc2626", "#b91c1c"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <Avatar style={styles.avatar}>
              <AvatarFallback style={styles.avatarFallback}>
                <Text style={styles.avatarText}>NVA</Text>
              </AvatarFallback>
            </Avatar>
            <Text style={styles.headerTitle}>Nguyễn Văn A</Text>
            <Text style={styles.headerSubtitle}>Huấn luyện viên</Text>
          </View>
        </LinearGradient>

        {/* Profile Info */}
        <View style={styles.profileInfoContainer}>
          <Card style={styles.profileCard}>
            {profileSections.map((section, sectionIdx) => (
              <View key={section.title}>
                {sectionIdx > 0 && <Separator style={styles.separator} />}
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <View style={styles.itemsContainer}>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <View key={item.label} style={styles.infoItem}>
                        <View style={styles.iconContainer}>
                          <Icon size={20} color="#dc2626" />
                        </View>
                        <View style={styles.infoTextContainer}>
                          <Text style={styles.infoLabel}>{item.label}</Text>
                          <Text style={styles.infoValue} numberOfLines={1}>
                            {item.value}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            ))}
          </Card>
        </View>

        {/* Settings */}
        <View style={styles.settingsContainer}>
          <Text style={styles.settingsTitle}>Cài đặt</Text>
          <Card style={styles.settingsCard}>
            {settingsItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingsItem,
                    index > 0 && styles.settingsItemBorder,
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.settingsLabel}>{item.label}</Text>
                  <Icon size={20} color="#9ca3af" />
                </TouchableOpacity>
              );
            })}
          </Card>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity
            style={styles.logoutButton}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <LogOut size={20} color="#dc2626" />
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Coach App v1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 80,
  },
  maxWidth: {
    maxWidth: 512,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 48,
  },
  headerContent: {
    alignItems: "center",
  },
  avatar: {
    width: 96,
    height: 96,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  avatarFallback: {
    backgroundColor: "#ffffff",
  },
  avatarText: {
    color: "#dc2626",
    fontSize: 24,
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#ffffff",
    opacity: 0.9,
    marginTop: 4,
  },
  profileInfoContainer: {
    paddingHorizontal: 16,
    marginTop: -24,
  },
  profileCard: {
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  separator: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
    fontSize: 16,
  },
  itemsContainer: {
    gap: 12,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#fef2f2",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  infoValue: {
    fontWeight: "500",
    color: "#111827",
    fontSize: 15,
  },
  settingsContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  settingsTitle: {
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
    fontSize: 16,
  },
  settingsCard: {
    overflow: "hidden",
  },
  settingsItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingsItemBorder: {
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
  },
  settingsLabel: {
    color: "#374151",
    fontSize: 15,
  },
  logoutContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 8,
    backgroundColor: "#ffffff",
    gap: 8,
  },
  logoutText: {
    color: "#dc2626",
    fontSize: 15,
    fontWeight: "500",
  },
  versionContainer: {
    alignItems: "center",
    paddingBottom: 16,
  },
  versionText: {
    fontSize: 14,
    color: "#6b7280",
  },
});
