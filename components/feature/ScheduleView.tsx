import { ClassCard } from "@/components/feature/ClassCard";
// import { scheduleData } from "@/data/mockData";
import {
  selectCoachAssignmentError,
  selectCoachAssignmentLoading,
  selectCoachAssignments,
} from "@/store/slices/coachAssignmentSlice";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react-native";
import { useState } from "react";
import {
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

  const dispatch = useDispatch<AppDispatch>();
  const coachAssignments = useSelector(selectCoachAssignments);
  const isLoading = useSelector(selectCoachAssignmentLoading);
  const error = useSelector(selectCoachAssignmentError);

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

        {/* Schedule by Day */}
        <View style={styles.scheduleList}>
          {groupedByDay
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
                      <ClassCard
                        key={assignment.assignmentId}
                        schedule={assignment}
                        onClick={() =>
                          onClassClick(assignment.classSchedule.scheduleId)
                        }
                        showStats={false}
                      />
                    ))}
                  </View>
                )}
              </View>
            ))}
        </View>
      </View>
    </ScrollView>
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
});
