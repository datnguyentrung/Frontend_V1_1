import { ClassCard } from "@/components/feature/ClassCard";
import { QuickFilters } from "@/components/feature/QuickFilters";
import { scheduleData } from "@/data/mockData";
import { AppDispatch } from "@/store/index";
import { selectUser } from "@/store/slices/authSlice";
import {
  clearError,
  clearSuccessMessage,
  fetchCoachAssignments,
  selectCoachAssignmentError,
  selectCoachAssignmentLoading,
  selectCoachAssignments,
} from "@/store/slices/coachAssignmentSlice";
import { Bell, TrendingUp } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

interface DashboardProps {
  onClassClick: (classId: string) => void;
}

export function Dashboard({ onClassClick }: DashboardProps) {
  const [selectedBranch, setSelectedBranch] = useState("Tất cả");
  const [selectedShift, setSelectedShift] = useState("Tất cả");
  const [refreshing, setRefreshing] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const userId = useSelector(selectUser)?.userId;
  const coachAssignments = useSelector(selectCoachAssignments);
  const isLoading = useSelector(selectCoachAssignmentLoading);
  const error = useSelector(selectCoachAssignmentError);

  // Handle load data
  const handleLoadData = () => {
    if (userId) {
      dispatch(fetchCoachAssignments(userId));
    }
  };

  // Handle pull to refresh
  const onRefresh = async () => {
    setRefreshing(true);
    if (userId) {
      await dispatch(fetchCoachAssignments(userId));
    }
    setRefreshing(false);
  };

  useEffect(() => {
    handleLoadData();

    // Cleanup khi thoát màn hình (tùy chọn)
    return () => {
      dispatch(clearError());
      dispatch(clearSuccessMessage());
    };
  }, [dispatch, userId]);

  // Safe filter with null check
  const filteredSchedules = Array.isArray(coachAssignments)
    ? coachAssignments.filter((schedule) => {
        const branchMatch =
          selectedBranch === "Tất cả" ||
          schedule.classSchedule.branchName === selectedBranch;
        const shiftMatch =
          selectedShift === "Tất cả" ||
          schedule.classSchedule.scheduleId.includes(selectedShift);
        return branchMatch && shiftMatch;
      })
    : [];

  const todayClassesCount = scheduleData.filter(
    (s) => s.weekday === "Thứ 2",
  ).length;
  const totalStudents = scheduleData.reduce(
    (sum, s) => sum + s.totalStudents,
    0,
  );

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0066CC" />
        <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Không thể tải dữ liệu</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <Button title="🔄 Tải lại" onPress={handleLoadData} color="#0066CC" />
      </View>
    );
  }

  if (!Array.isArray(coachAssignments) || coachAssignments.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyIcon}>📋</Text>
        <Text style={styles.emptyTitle}>Chưa có dữ liệu</Text>
        <Text style={styles.emptyMessage}>
          Bạn chưa có lớp học nào được phân công
        </Text>
        <Button title="🔄 Tải lại" onPress={handleLoadData} color="#0066CC" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#DC2626"]}
          tintColor="#DC2626"
        />
      }
    >
      <View style={styles.maxWidth}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Xin chào,</Text>
              <Text style={styles.name}>HLV Nguyễn Văn A</Text>
            </View>
            <View style={styles.bellContainer}>
              <Bell color="white" size={24} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Lớp hôm nay</Text>
              <Text style={styles.statValue}>{todayClassesCount}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Tổng học viên</Text>
              <Text style={styles.statValue}>{totalStudents}</Text>
            </View>
          </View>
        </View>

        {/* Smart Notification */}
        <View style={styles.notification}>
          <TrendingUp color="#D97706" size={20} />
          <View style={styles.notificationContent}>
            <Text style={styles.notificationTitle}>Nhắc nhở</Text>
            <Text style={styles.notificationText}>
              Còn 15 phút nữa đến ca dạy tại CS 1 - Lớp BASIC (17:30)
            </Text>
          </View>
        </View>

        {/* Quick Filters */}
        <View style={styles.filtersContainer}>
          <QuickFilters
            branchLists={[
              ...new Set(
                coachAssignments.map(
                  (assignment) => assignment.classSchedule.branchName,
                ),
              ),
            ]}
            selectedBranch={selectedBranch}
            selectedShift={selectedShift}
            onBranchChange={setSelectedBranch}
            onShiftChange={setSelectedShift}
          />
        </View>

        {/* Class List */}
        <View style={styles.classListContainer}>
          <View style={styles.classListHeader}>
            <Text style={styles.classListTitle}>Lịch dạy tuần này</Text>
            <View style={styles.classBadge}>
              <Text style={styles.classBadgeText}>
                {filteredSchedules.length} lớp
              </Text>
            </View>
          </View>

          {filteredSchedules.map((schedule) => (
            <ClassCard
              key={schedule.classSchedule.scheduleId}
              schedule={schedule}
              onClick={() => onClassClick(schedule.classSchedule.scheduleId)}
              showStats={false}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  maxWidth: {
    maxWidth: 500,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    backgroundColor: "#DC2626",
    padding: 24,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  greeting: {
    color: "white",
    fontSize: 14,
    opacity: 0.9,
  },
  name: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  bellContainer: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FBBF24",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  statLabel: {
    color: "white",
    fontSize: 12,
    opacity: 0.9,
  },
  statValue: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 4,
  },
  notification: {
    flexDirection: "row",
    backgroundColor: "#FEF3C7",
    borderLeftWidth: 4,
    borderLeftColor: "#EAB308",
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontWeight: "600",
    color: "#78350F",
  },
  notificationText: {
    fontSize: 14,
    color: "#92400E",
    marginTop: 4,
  },
  filtersContainer: {
    padding: 16,
  },
  classListContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  classListHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  classListTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  classBadge: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  classBadgeText: {
    color: "#991B1B",
    fontSize: 12,
    fontWeight: "600",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F9FAFB",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6B7280",
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#DC2626",
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
  },
});
