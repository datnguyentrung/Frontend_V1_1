import { useLocalSearchParams, useRouter } from "expo-router";
import { AttendanceDetail } from "@/components/feature/AttendanceDetail";
import { View } from "react-native";

export default function ClassDetailScreen() {
  const { id } = useLocalSearchParams(); // Lấy ID từ URL
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <AttendanceDetail
        classId={id as string}
        onBack={() => router.back()} // Quay lại trang trước
      />
    </View>
  );
}
