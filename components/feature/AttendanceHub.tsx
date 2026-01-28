import { ClassCard } from "@/components/feature/ClassCard";
import { Badge } from "@/components/ui/badge";
// import { getTodayClasses } from "@/data/mockData";
import { Response } from "@/types/Operation/CoachAssignmentType";
import { Calendar, ChevronRight } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { selectCoachAssignments } from "../../store/slices/coachAssignmentSlice";

interface AttendanceHubProps {
  onClassClick: (classId: string) => void;
}

export function AttendanceHub({ onClassClick }: AttendanceHubProps) {
  const coachAssignments = useSelector(selectCoachAssignments);

  const currentDate = new Date();
  const dateString = currentDate.toLocaleDateString("vi-VN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const getTodayClasses = (coachAssignments: Response[]) => {
    // Convert JS getDay() (0=Sun, 1=Mon, ..., 6=Sat) to weekday format (1=CN, 2=T2, ..., 7=T7)
    const jsDay = currentDate.getDay(); // 0-6
    const weekdayNumber = jsDay === 0 ? 1 : jsDay + 1; // 1-7 where 1=CN, 2=T2, etc.

    return coachAssignments.filter(
      (assignment) =>
        assignment.classSchedule.scheduleId.charAt(2) ===
        weekdayNumber.toString(),
    );
  };

  const todayClasses = getTodayClasses(coachAssignments);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.maxWidth}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerTop}>
              <Text style={styles.title}>Điểm danh hôm nay</Text>
              <Badge variant="destructive">
                <Text style={styles.badgeText}>{todayClasses.length} lớp</Text>
              </Badge>
            </View>
            <View style={styles.dateRow}>
              <Calendar width={16} height={16} color="#6B7280" />
              <Text style={styles.dateText}>{dateString}</Text>
            </View>
          </View>
        </View>

        {/* Today's Classes */}
        <View style={styles.classesSection}>
          {todayClasses.length === 0 ? (
            <View style={styles.emptyState}>
              <Calendar width={64} height={64} color="#D1D5DB" />
              <Text style={styles.emptyText}>Không có lớp học nào hôm nay</Text>
            </View>
          ) : (
            <View style={styles.classList}>
              {todayClasses.map((schedule) => (
                <View key={schedule.assignmentId} style={styles.classItem}>
                  <ClassCard
                    schedule={schedule}
                    onClick={() => {
                      console.log(
                        "Class clicked:",
                        schedule.classSchedule.scheduleId,
                      );
                      onClassClick(schedule.classSchedule.scheduleId);
                    }}
                    showStats={true}
                  />
                  {/* Quick Stats Overlay */}
                  <View style={styles.chevronOverlay}>
                    <ChevronRight width={20} height={20} color="#9CA3AF" />
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Summary Section */}
        {todayClasses.length > 0 && (
          <View style={styles.summarySection}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Tổng quan hôm nay</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <View style={[styles.statCircle, styles.statCircleGreen]}>
                    <Text style={styles.statNumberGreen}>
                      {/* {todayClasses.reduce((sum, c) => sum + c.attended, 0)} */}
                      35
                    </Text>
                  </View>
                  <Text style={styles.statLabel}>Có mặt</Text>
                </View>
                <View style={styles.statItem}>
                  <View style={[styles.statCircle, styles.statCircleYellow]}>
                    <Text style={styles.statNumberYellow}>
                      {/* {todayClasses.reduce((sum, c) => sum + c.late, 0)} */}
                      5
                    </Text>
                  </View>
                  <Text style={styles.statLabel}>Muộn</Text>
                </View>
                <View style={styles.statItem}>
                  <View style={[styles.statCircle, styles.statCircleRed]}>
                    <Text style={styles.statNumberRed}>
                      {/* {todayClasses.reduce((sum, c) => sum + c.absent, 0)} */}
                      3
                    </Text>
                  </View>
                  <Text style={styles.statLabel}>Vắng</Text>
                </View>
              </View>
            </View>
          </View>
        )}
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
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dateText: {
    fontSize: 14,
    color: "#6B7280",
  },
  classesSection: {
    padding: 16,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 48,
  },
  emptyText: {
    color: "#6B7280",
    marginTop: 12,
  },
  classList: {
    gap: 12,
  },
  classItem: {
    position: "relative",
  },
  chevronOverlay: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: [{ translateY: -10 }],
  },
  summarySection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  summaryCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },
  summaryTitle: {
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 12,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statCircleGreen: {
    backgroundColor: "#D1FAE5",
  },
  statCircleYellow: {
    backgroundColor: "#FEF3C7",
  },
  statCircleRed: {
    backgroundColor: "#FEE2E2",
  },
  statNumberGreen: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#047857",
  },
  statNumberYellow: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#B45309",
  },
  statNumberRed: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DC2626",
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
