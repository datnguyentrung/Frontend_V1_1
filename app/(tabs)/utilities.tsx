import {
  BarChart3,
  BookOpen,
  FileText,
  HelpCircle,
  MessageSquare,
  Settings,
} from "lucide-react-native";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const utilityItems = [
  {
    id: "lesson-plans",
    title: "Giáo án",
    description: "Xem và quản lý giáo án giảng dạy",
    icon: FileText,
    color: "bg-blue-500",
  },
  {
    id: "resources",
    title: "Tài liệu",
    description: "Thư viện tài liệu và video hướng dẫn",
    icon: BookOpen,
    color: "bg-green-500",
  },
  {
    id: "reports",
    title: "Báo cáo",
    description: "Thống kê và báo cáo giảng dạy",
    icon: BarChart3,
    color: "bg-purple-500",
  },
  {
    id: "settings",
    title: "Cài đặt",
    description: "Tùy chỉnh ứng dụng",
    icon: Settings,
    color: "bg-gray-500",
  },
  {
    id: "feedback",
    title: "Phản hồi",
    description: "Gửi ý kiến và đề xuất",
    icon: MessageSquare,
    color: "bg-orange-500",
  },
  {
    id: "help",
    title: "Trợ giúp",
    description: "Hướng dẫn sử dụng ứng dụng",
    icon: HelpCircle,
    color: "bg-teal-500",
  },
];

const getColorStyle = (colorClass: string) => {
  const colorMap: { [key: string]: string } = {
    "bg-blue-500": "#3B82F6",
    "bg-green-500": "#10B981",
    "bg-purple-500": "#8B5CF6",
    "bg-gray-500": "#6B7280",
    "bg-orange-500": "#F97316",
    "bg-teal-500": "#14B8A6",
  };
  return colorMap[colorClass] || "#6B7280";
};

export default function Utilities() {
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Tiện ích</Text>
          <Text style={styles.subtitle}>Công cụ hỗ trợ giảng dạy</Text>
        </View>

        {/* Utility Grid */}
        <View style={styles.gridContainer}>
          {utilityItems.map((item) => {
            const Icon = item.icon;
            return (
              <View key={item.id} style={styles.card}>
                <TouchableOpacity
                  onPress={() => console.log("Pressed " + item.title)}
                >
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: getColorStyle(item.color) },
                    ]}
                  >
                    <Icon size={24} color="white" />
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDescription} numberOfLines={2}>
                    {item.description}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    marginBottom: 80,
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    marginTop: 4,
  },
  gridContainer: {
    padding: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    padding: 16,
    width: "48%",
    backgroundColor: "white",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: "#6B7280",
  },
});
