import { StudentAttendanceRow } from "@/components/feature/StudentAttendanceRow";
// import { Student, getStudentsByClassId } from "@/data/mockData";
import { LoadingModal } from "@/components/ui/loading-modal";
import { studentAttendanceService } from "@/services/operation/studentAttendanceService";
import { studentEnrollmentService } from "@/services/operation/studentEnrollmentService";
import { selectCoachAssignments } from "@/store/slices/coachAssignmentSlice";
import { Response as AttendanceResponse } from "@/types/Operation/StudentAttendanceType";
import { SimpleResponse as EnrollmentResponse } from "@/types/Operation/StudentEnrollmentType";
import ParallaxScrollView from "@components/parallax-scroll-view";
import { ArrowLeft, CheckCircle2, Save, Users } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  Alert,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import { AttendanceStatus } from "../../enums/CoreEnums";

interface AttendanceDetailProps {
  classId: string;
  onBack: () => void;
}

export function AttendanceDetail({ classId, onBack }: AttendanceDetailProps) {
  const coachAssignments = useSelector(selectCoachAssignments);

  // console.log("=== DEBUG AttendanceDetail ===");
  // console.log("classId received:", classId);
  // console.log("coachAssignments length:", coachAssignments.length);
  // console.log(
  //   "All scheduleIds:",
  //   coachAssignments.map((s) => s.classSchedule.scheduleId),
  // );

  const schedule = coachAssignments.find(
    (s) => s.classSchedule.scheduleId === classId,
  );

  // console.log("Found schedule:", schedule ? "YES" : "NO");

  const [enrollments, setEnrollments] = useState<AttendanceResponse[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fetchClassStudents = async () => {
    const classStudents: EnrollmentResponse[] =
      await studentEnrollmentService.getEnrollmentsByClassId(classId);
    const attendanceRecords: AttendanceResponse[] =
      await studentAttendanceService.filterAttendanceRecords(
        classId,
        new Date().toISOString().split("T")[0],
      );

    // Merge classStudents into attendanceRecords to create mergedEnrollments
    const mergedEnrollments: AttendanceResponse[] = [
      ...attendanceRecords,
      ...classStudents
        .filter(
          (enrollment) =>
            !attendanceRecords.some(
              (record) => record.enrollmentId === enrollment.enrollmentId,
            ),
        )
        .map((enrollment) => ({
          attendanceId: undefined as any,
          enrollmentId: enrollment.enrollmentId,
          studentId: enrollment.studentSummary.userId,
          studentName: enrollment.studentSummary.fullName,
          classScheduleId: classId,
          sessionDate: new Date().toISOString().split("T")[0],
          attendanceStatus: undefined as any,
          checkInTime: null,
          recordedByCoachName: null,
          evaluationStatus: null,
          note: null,
          evaluatedByCoachName: null,
          updatedAt: undefined as any,
        })),
    ];

    setEnrollments(mergedEnrollments);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchClassStudents();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchClassStudents();
  }, [classId]);

  if (!schedule) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Không tìm thấy lớp học</Text>
        <Text style={styles.errorText}>ID: {classId}</Text>
      </View>
    );
  }

  const handleEnrollmentUpdate = (
    enrollmentId: string,
    updates: Partial<EnrollmentResponse>,
  ) => {
    setEnrollments((prev) =>
      prev.map((enrollment) =>
        enrollment.enrollmentId === enrollmentId
          ? { ...enrollment, ...updates }
          : enrollment,
      ),
    );
  };

  const handleMarkAllAbsent = () => {
    Alert.alert(
      "Xác nhận khởi tạo điểm danh?",
      "Hệ thống sẽ khởi tạo điểm danh vắng cho tất cả học viên trong buổi học này.",
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "Đồng ý",
          onPress: async () => {
            setIsLoading(true);
            try {
              const response =
                await studentAttendanceService.initializeAttendance({
                  classScheduleId: classId,
                  sessionDate: new Date().toISOString().split("T")[0],
                });

              // Cập nhật danh sách học viên đã điểm danh vào state
              if (response.data && response.data.length > 0) {
                // Map response data to AttendanceResponse format
                const updatedEnrollments: AttendanceResponse[] =
                  response.data.map((item) => ({
                    attendanceId: item.attendanceId,
                    enrollmentId: item.enrollmentId,
                    studentId: item.studentId,
                    studentName: item.studentName,
                    classScheduleId: classId,
                    sessionDate: new Date().toISOString().split("T")[0],
                    attendanceStatus: AttendanceStatus.ABSENT,
                    checkInTime: null,
                    recordedByCoachName: null,
                    evaluationStatus: null,
                    note: null,
                    evaluatedByCoachName: null,
                    updatedAt: new Date().toISOString(),
                  }));

                setEnrollments(updatedEnrollments);

                Alert.alert(
                  "Khởi tạo điểm danh thành công!",
                  `Đã khởi tạo điểm danh vắng cho ${response.data.length} học viên.\nBạn có thể chỉnh sửa trạng thái điểm danh cho từng học viên.`,
                );
              }
            } catch (error: any) {
              console.error("Error initializing attendance:", error);
              const errorMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Có lỗi xảy ra khi khởi tạo điểm danh";
              Alert.alert("Lỗi khởi tạo điểm danh", errorMessage);
            } finally {
              setIsLoading(false);
            }
          },
        },
      ],
    );
  };

  const handleSave = () => {
    Alert.alert(
      "Đã lưu điểm danh thành công!",
      `Lớp ${schedule.classSchedule.scheduleLevel} - ${schedule.classSchedule.startTime} - ${schedule.classSchedule.endTime}`,
    );
  };

  const attendedCount = enrollments.filter(
    (s) => s.attendanceStatus === "X" || s.attendanceStatus === "B",
  ).length;
  const lateCount = enrollments.filter(
    (s) => s.attendanceStatus === "M",
  ).length;
  const absentCount = enrollments.filter(
    (s) => s.attendanceStatus === "V" || s.attendanceStatus === "P",
  ).length;
  const pendingCount = enrollments.filter(
    (s) => s.attendanceStatus === null || s.attendanceStatus === undefined,
  ).length;

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <ArrowLeft color="white" size={20} />
          <Text style={styles.backText}>Quay lại</Text>
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>
              {schedule.classSchedule.scheduleLevel}
            </Text>
            <View style={styles.branchBadge}>
              <Text style={styles.branchBadgeText}>
                {schedule.classSchedule.branchName}
              </Text>
            </View>
          </View>
          <Text style={styles.scheduleTime}>
            {schedule.classSchedule.startTime} -{" "}
            {schedule.classSchedule.endTime}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: "#10B981" }]} />
              <Text style={styles.statText}>{attendedCount}</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: "#EAB308" }]} />
              <Text style={styles.statText}>{lateCount}</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: "#EF4444" }]} />
              <Text style={styles.statText}>{absentCount}</Text>
            </View>
            <View style={[styles.statItem, { opacity: 0.6 }]}>
              <Users color="white" size={12} />
              <Text style={styles.statText}>{enrollments.length}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          onPress={handleMarkAllAbsent}
          style={styles.actionButtonPrimary}
          activeOpacity={0.8}
        >
          <CheckCircle2 color="#DC2626" size={16} />
          <Text style={styles.actionTextPrimary}>Điểm danh tất cả</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleSave}
          style={styles.actionButtonSecondary}
          activeOpacity={0.8}
        >
          <Save color="white" size={16} />
          <Text style={styles.actionTextSecondary}>Lưu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // console.log("Rendering AttendanceDetail with enrollments:", enrollments);

  return (
    <View style={styles.container}>
      {/* Header */}
      <ParallaxScrollView
        headerBackgroundColor={{ light: "#DC2626", dark: "#B91C1C" }}
        headerImage={renderHeader()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#DC2626"]}
            tintColor="#DC2626"
          />
        }
      >
        {/* Student List */}
        <View style={styles.studentListContainer}>
          <View style={styles.studentListContent}>
            {enrollments.length === 0 ? (
              <View style={styles.emptyState}>
                <Users color="#D1D5DB" size={64} />
                <Text style={styles.emptyText}>Chưa có học viên trong lớp</Text>
              </View>
            ) : (
              <View style={styles.studentListInner}>
                <View style={styles.studentListHeader}>
                  <View style={styles.studentListHeaderContent}>
                    <Text style={styles.studentListHeaderTitle}>
                      Danh sách học viên
                    </Text>
                    <Text style={styles.studentListHeaderCount}>
                      {enrollments.length - pendingCount}/{enrollments.length}
                    </Text>
                  </View>
                </View>

                {enrollments.map((enrollment) => (
                  <StudentAttendanceRow
                    key={enrollment.studentId}
                    attendance={enrollment}
                    onUpdate={handleEnrollmentUpdate}
                  />
                ))}
              </View>
            )}
          </View>
        </View>
      </ParallaxScrollView>

      {/* Loading Modal */}
      <LoadingModal visible={isLoading} message="Đang khởi tạo điểm danh..." />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingBottom: 80,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "#6B7280",
  },
  header: {
    backgroundColor: "#DC2626",
    paddingTop: 40,
  },
  headerContent: {
    padding: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  backText: {
    color: "white",
    fontWeight: "500",
  },
  headerInfo: {
    gap: 8,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  branchBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  branchBadgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
  scheduleTime: {
    color: "white",
    fontSize: 14,
    opacity: 0.9,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 12,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statText: {
    color: "white",
    fontSize: 14,
  },
  quickActions: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  actionButtonPrimary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    gap: 8,
  },
  actionTextPrimary: {
    color: "#DC2626",
    fontWeight: "500",
    fontSize: 14,
  },
  actionButtonSecondary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    gap: 8,
  },
  actionTextSecondary: {
    color: "white",
    fontWeight: "500",
    fontSize: 14,
  },
  studentListContainer: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  studentListContent: {
    maxWidth: 500,
    width: "100%",
    alignSelf: "center",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 48,
    gap: 12,
  },
  emptyText: {
    color: "#6B7280",
  },
  studentListInner: {
    backgroundColor: "white",
  },
  studentListHeader: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  studentListHeaderContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  studentListHeaderTitle: {
    fontWeight: "500",
    color: "#374151",
    fontSize: 14,
  },
  studentListHeaderCount: {
    color: "#6B7280",
    fontSize: 14,
  },
});
