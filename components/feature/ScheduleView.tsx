import { ClassCard } from "@/components/feature/ClassCard";
import { Toast } from "@/components/ui/toast";
import { selectUser } from "@/store/slices/authSlice";
import {
  fetchCoachAssignments,
  selectCoachAssignmentError,
  selectCoachAssignmentLoading,
  selectCoachAssignments,
} from "@/store/slices/coachAssignmentSlice";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../store";

interface ScheduleViewProps {
  onClassClick: (classId: string) => void;
}

export function ScheduleView({ onClassClick }: ScheduleViewProps) {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "warning" as const,
  });

  const dispatch = useDispatch<AppDispatch>();
  const userId = useSelector(selectUser)?.userId;
  const coachAssignments = useSelector(selectCoachAssignments);
  const isLoading = useSelector(selectCoachAssignmentLoading);
  const error = useSelector(selectCoachAssignmentError);

  // Lấy ngày hiện tại (thứ mấy: 1=Chủ nhật, 2=Thứ 2, ..., 7=Thứ 7)
  const getCurrentDay = () => {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0=CN, 1=T2, 2=T3, ..., 6=T7
    return dayOfWeek === 0 ? "1" : String(dayOfWeek + 1);
  };

  const currentDay = getCurrentDay();

  const weekdays = [
    ...new Set(
      coachAssignments.map((assignment) =>
        assignment.classSchedule.scheduleId.charAt(2),
      ),
    ),
  ];
  const groupedByDay = weekdays.map((day) => ({
    day,
    classes: coachAssignments.filter(
      (assignment) => assignment.classSchedule.scheduleId.charAt(2) === day,
    ),
  }));

  const handleRetry = () => {
    if (userId) {
      dispatch(fetchCoachAssignments(userId));
    }
  };

  const handleClassClick = (classId: string, day: string) => {
    if (day !== currentDay) {
      setToast({
        visible: true,
        message: "Ngoài thời gian điểm danh",
        type: "warning",
      });
      return;
    }
    onClassClick(classId);
  };

  return (
    <>
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onHide={() => setToast({ ...toast, visible: false })}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.maxWidth}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={styles.headerTop}>
                <Text style={styles.title}>Lịch dạy</Text>
                <CalendarIcon size={24} color="#DC2626" />
              </View>

              {/* Week Selector */}
              <View style={styles.weekSelector}>
                <TouchableOpacity
                  style={styles.weekButton}
                  onPress={() => setCurrentWeek(currentWeek - 1)}
                >
                  <ChevronLeft size={20} color="#374151" />
                </TouchableOpacity>

                <View style={styles.weekInfo}>
                  <Text style={styles.weekText}>
                    {currentWeek === 0
                      ? "Tuần này"
                      : `Tuần ${currentWeek > 0 ? "+" : ""}${currentWeek}`}
                  </Text>
                  <Text style={styles.weekDateText}>19 - 25 Tháng 1, 2026</Text>
                </View>

                <TouchableOpacity
                  style={styles.weekButton}
                  onPress={() => setCurrentWeek(currentWeek + 1)}
                >
                  <ChevronRight size={20} color="#374151" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Loading State */}
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#DC2626" />
              <Text style={styles.loadingText}>Đang tải lịch dạy...</Text>
            </View>
          )}

          {/* Error State */}
          {!isLoading && error && (
            <View style={styles.errorContainer}>
              <View style={styles.errorContent}>
                <AlertCircle size={48} color="#DC2626" />
                <Text style={styles.errorTitle}>Không thể tải lịch dạy</Text>
                <Text style={styles.errorMessage}>{error}</Text>
                <TouchableOpacity
                  style={styles.retryButton}
                  onPress={handleRetry}
                >
                  <RefreshCw size={16} color="#FFFFFF" />
                  <Text style={styles.retryButtonText}>Thử lại</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Schedule by Day */}
          {!isLoading && !error && (
            <View style={styles.scheduleList}>
              {groupedByDay.length === 0 ? (
                <View style={styles.emptySchedule}>
                  <CalendarIcon size={48} color="#9CA3AF" />
                  <Text style={styles.emptyScheduleTitle}>
                    Chưa có lịch dạy
                  </Text>
                  <Text style={styles.emptyScheduleText}>
                    Bạn chưa được phân công lớp nào trong tuần này
                  </Text>
                </View>
              ) : (
                groupedByDay
                  .sort((a, b) => a.day.localeCompare(b.day))
                  .map(({ day, classes }) => (
                    <View key={day} style={styles.daySection}>
                      <View style={styles.dayHeader}>
                        <Text style={styles.dayTitle}>Thứ {day}</Text>
                        <View
                          style={[
                            styles.badge,
                            classes.length > 0 && styles.badgeActive,
                          ]}
                        >
                          <Text
                            style={[
                              styles.badgeText,
                              classes.length > 0 && styles.badgeTextActive,
                            ]}
                          >
                            {classes.length} lớp
                          </Text>
                        </View>
                      </View>

                      {classes.length === 0 ? (
                        <View style={styles.emptyState}>
                          <Text style={styles.emptyText}>Không có lớp</Text>
                        </View>
                      ) : (
                        <View style={styles.classList}>
                          {classes.map((assignment) => (
                            <View
                              key={assignment.assignmentId}
                              style={day !== currentDay && styles.disabledCard}
                            >
                              <ClassCard
                                schedule={assignment}
                                onClick={() =>
                                  handleClassClick(
                                    assignment.classSchedule.scheduleId,
                                    day,
                                  )
                                }
                                showStats={false}
                              />
                            </View>
                          ))}
                        </View>
                      )}
                    </View>
                  ))
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  contentContainer: {
    paddingBottom: 80,
  },
  maxWidth: {
    maxWidth: 768,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingTop: 40,
  },
  headerContent: {
    padding: 16,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  weekSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 8,
  },
  weekButton: {
    padding: 4,
  },
  weekInfo: {
    alignItems: "center",
  },
  weekText: {
    fontWeight: "500",
    color: "#111827",
    fontSize: 14,
  },
  weekDateText: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  scheduleList: {
    padding: 16,
  },
  daySection: {
    marginBottom: 16,
  },
  dayHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  dayTitle: {
    fontWeight: "600",
    color: "#111827",
    fontSize: 16,
  },
  badge: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeActive: {
    backgroundColor: "#FEE2E2",
  },
  badgeText: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  badgeTextActive: {
    color: "#B91C1C",
  },
  emptyState: {
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#6B7280",
  },
  classList: {
    gap: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: "#6B7280",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    paddingVertical: 80,
  },
  errorContent: {
    alignItems: "center",
    maxWidth: 320,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },
  errorMessage: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DC2626",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  emptySchedule: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyScheduleTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyScheduleText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  disabledCard: {
    opacity: 0.6,
    backgroundColor: "#F3F4F6",
  },
});
