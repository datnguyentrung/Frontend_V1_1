import { AttendanceStatus } from "@/enums/CoreEnums";
import { EvaluationStatus } from "@/enums/OperationEnums";
import { useAppDispatch } from "@/store/hooks";
import {
  updateAttendanceEvaluationAction,
  updateAttendanceStatusAction,
} from "@/store/slices/attendanceSlice";
import { Response as AttendanceSimpleResponse } from "@/types/Operation/StudentAttendanceType";
import { CheckCircle2, Clock, StickyNote, XCircle } from "lucide-react-native";
import { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface StudentAttendanceRowProps {
  attendance: AttendanceSimpleResponse;
  onUpdate: (
    studentId: string,
    updates: Partial<AttendanceSimpleResponse>,
  ) => void;
}

export function StudentAttendanceRow({
  attendance,
  onUpdate,
}: StudentAttendanceRowProps) {
  const dispatch = useAppDispatch();
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [tempNote, setTempNote] = useState(attendance.note || "");

  // Disable attendance buttons when status is null or undefined
  const isAttendanceDisabled =
    attendance.attendanceStatus === null ||
    attendance.attendanceStatus === undefined;

  // Disable evaluation buttons when attendance is ABSENT or EXCUSED
  const isEvaluationDisabled =
    attendance.attendanceStatus === AttendanceStatus.ABSENT ||
    attendance.attendanceStatus === AttendanceStatus.EXCUSED ||
    isAttendanceDisabled;

  const handleAttendanceChange = (status: AttendanceStatus) => {
    // Save previous state for rollback
    const previousStatus = attendance.attendanceStatus;
    const previousEvaluation = attendance.evaluationStatus;

    // Update local state for immediate UI feedback
    onUpdate(attendance.enrollmentId, {
      attendanceStatus: status,
      evaluationStatus: null,
    });

    // Dispatch Redux action for API call
    dispatch(
      updateAttendanceStatusAction({
        attendanceId: attendance.attendanceId,
        studentId: attendance.studentId,
        attendanceStatus: status,
        checkInTime: new Date().toISOString(),
      }),
    )
      .unwrap()
      .catch((error) => {
        // Rollback to previous state on error
        onUpdate(attendance.enrollmentId, {
          attendanceStatus: previousStatus,
          evaluationStatus: previousEvaluation,
        });
        console.error("Failed to update attendance status:", error);
      });
  };

  const handleEvaluationChange = (evaluation: EvaluationStatus) => {
    // Save previous state for rollback
    const previousEvaluation = attendance.evaluationStatus;

    // Update local state for immediate UI feedback
    onUpdate(attendance.enrollmentId, { evaluationStatus: evaluation });

    // Dispatch Redux action for API call
    dispatch(
      updateAttendanceEvaluationAction({
        attendanceId: attendance.attendanceId,
        studentId: attendance.studentId,
        evaluationStatus: evaluation,
      }),
    )
      .unwrap()
      .catch((error) => {
        // Rollback to previous state on error
        onUpdate(attendance.enrollmentId, {
          evaluationStatus: previousEvaluation,
        });
        console.error("Failed to update evaluation status:", error);
      });
  };

  const handleNoteSave = () => {
    // Save previous note for rollback
    const previousNote = attendance.note;

    // Update local state for immediate UI feedback
    onUpdate(attendance.enrollmentId, { note: tempNote });

    // Dispatch Redux action for API call
    dispatch(
      updateAttendanceEvaluationAction({
        attendanceId: attendance.attendanceId,
        studentId: attendance.studentId,
        note: tempNote,
      }),
    )
      .unwrap()
      .then(() => {
        // Only close dialog on success
        setNoteDialogOpen(false);
      })
      .catch((error) => {
        // Rollback to previous note on error
        onUpdate(attendance.enrollmentId, { note: previousNote });
        setTempNote(previousNote || "");
        console.error("Failed to update note:", error);
        // Keep dialog open so user can try again
      });
  };

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    return parts[parts.length - 1].charAt(0).toUpperCase();
  };

  return (
    <>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {getInitials(attendance.studentName)}
          </Text>
        </View>

        <View style={styles.nameContainer}>
          <Text style={styles.name}>{attendance.studentName}</Text>
          {attendance.note && (
            <Text style={styles.note} numberOfLines={1}>
              {attendance.note}
            </Text>
          )}
        </View>

        <View style={styles.buttonsContainer}>
          {/* Attendance Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={[
                styles.button,
                isAttendanceDisabled
                  ? styles.buttonDisabled
                  : attendance.attendanceStatus === AttendanceStatus.PRESENT
                    ? styles.buttonPresentActive
                    : styles.buttonPresentInactive,
              ]}
              onPress={() =>
                !isAttendanceDisabled &&
                handleAttendanceChange(AttendanceStatus.PRESENT)
              }
              activeOpacity={isAttendanceDisabled ? 1 : 0.7}
              disabled={isAttendanceDisabled}
            >
              <CheckCircle2
                color={
                  isAttendanceDisabled
                    ? "#9CA3AF"
                    : attendance.attendanceStatus === AttendanceStatus.PRESENT
                      ? "white"
                      : "#16A34A"
                }
                size={16}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                isAttendanceDisabled
                  ? styles.buttonDisabled
                  : attendance.attendanceStatus === AttendanceStatus.LATE
                    ? styles.buttonLateActive
                    : styles.buttonLateInactive,
              ]}
              onPress={() =>
                !isAttendanceDisabled &&
                handleAttendanceChange(AttendanceStatus.LATE)
              }
              activeOpacity={isAttendanceDisabled ? 1 : 0.7}
              disabled={isAttendanceDisabled}
            >
              <Clock
                color={
                  isAttendanceDisabled
                    ? "#9CA3AF"
                    : attendance.attendanceStatus === AttendanceStatus.LATE
                      ? "white"
                      : "#EAB308"
                }
                size={16}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                isAttendanceDisabled
                  ? styles.buttonDisabled
                  : attendance.attendanceStatus === AttendanceStatus.ABSENT ||
                      attendance.attendanceStatus === AttendanceStatus.EXCUSED
                    ? styles.buttonAbsentActive
                    : styles.buttonAbsentInactive,
              ]}
              onPress={() =>
                !isAttendanceDisabled &&
                handleAttendanceChange(AttendanceStatus.ABSENT)
              }
              activeOpacity={isAttendanceDisabled ? 1 : 0.7}
              disabled={isAttendanceDisabled}
            >
              <XCircle
                color={
                  isAttendanceDisabled
                    ? "#9CA3AF"
                    : attendance.attendanceStatus === AttendanceStatus.ABSENT ||
                        attendance.attendanceStatus === AttendanceStatus.EXCUSED
                      ? "white"
                      : "#DC2626"
                }
                size={16}
              />
            </TouchableOpacity>
          </View>

          {/* Evaluation Buttons */}
          <View style={[styles.buttonGroup, { marginLeft: 8 }]}>
            <TouchableOpacity
              style={[
                styles.button,
                isEvaluationDisabled
                  ? styles.buttonDisabled
                  : attendance.evaluationStatus === EvaluationStatus.GOOD
                    ? styles.buttonGoodActive
                    : styles.buttonGoodInactive,
              ]}
              onPress={() =>
                !isEvaluationDisabled &&
                handleEvaluationChange(EvaluationStatus.GOOD)
              }
              activeOpacity={isEvaluationDisabled ? 1 : 0.7}
              disabled={isEvaluationDisabled}
            >
              <Text
                style={[
                  styles.evaluationText,
                  isEvaluationDisabled
                    ? styles.evaluationTextDisabled
                    : attendance.evaluationStatus === EvaluationStatus.GOOD
                      ? styles.evaluationTextActive
                      : styles.evaluationTextGood,
                ]}
              >
                T
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                isEvaluationDisabled
                  ? styles.buttonDisabled
                  : attendance.evaluationStatus === EvaluationStatus.AVERAGE
                    ? styles.buttonAverageActive
                    : styles.buttonAverageInactive,
              ]}
              onPress={() =>
                !isEvaluationDisabled &&
                handleEvaluationChange(EvaluationStatus.AVERAGE)
              }
              activeOpacity={isEvaluationDisabled ? 1 : 0.7}
              disabled={isEvaluationDisabled}
            >
              <Text
                style={[
                  styles.evaluationText,
                  isEvaluationDisabled
                    ? styles.evaluationTextDisabled
                    : attendance.evaluationStatus === EvaluationStatus.AVERAGE
                      ? styles.evaluationTextActive
                      : styles.evaluationTextAverage,
                ]}
              >
                TB
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                isEvaluationDisabled
                  ? styles.buttonDisabled
                  : attendance.evaluationStatus === EvaluationStatus.WEAK
                    ? styles.buttonWeakActive
                    : styles.buttonWeakInactive,
              ]}
              onPress={() =>
                !isEvaluationDisabled &&
                handleEvaluationChange(EvaluationStatus.WEAK)
              }
              activeOpacity={isEvaluationDisabled ? 1 : 0.7}
              disabled={isEvaluationDisabled}
            >
              <Text
                style={[
                  styles.evaluationText,
                  isEvaluationDisabled
                    ? styles.evaluationTextDisabled
                    : attendance.evaluationStatus === EvaluationStatus.WEAK
                      ? styles.evaluationTextActive
                      : styles.evaluationTextWeak,
                ]}
              >
                Y
              </Text>
            </TouchableOpacity>
          </View>

          {/* Note Button */}
          <TouchableOpacity
            style={[
              styles.button,
              styles.noteButton,
              attendance.note ? styles.noteButtonActive : null,
            ]}
            onPress={() => setNoteDialogOpen(true)}
            activeOpacity={0.7}
          >
            <StickyNote
              color={attendance.note ? "#2563EB" : "#6B7280"}
              size={16}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Note Modal */}
      <Modal
        visible={noteDialogOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setNoteDialogOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Ghi chú - {attendance.studentName}
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="Nhập ghi chú về học viên..."
              value={tempNote}
              onChangeText={setTempNote}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleNoteSave}
                activeOpacity={0.8}
              >
                <Text style={styles.saveButtonText}>Lưu</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setTempNote(attendance.note || "");
                  setNoteDialogOpen(false);
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>Hủy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#DC2626",
    fontSize: 18,
    fontWeight: "600",
  },
  nameContainer: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontWeight: "500",
    color: "#111827",
    fontSize: 14,
    flexWrap: "wrap",
  },
  note: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  buttonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 4,
  },
  button: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 1,
  },
  buttonPresentActive: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  buttonPresentInactive: {
    backgroundColor: "white",
    borderColor: "#86EFAC",
  },
  buttonLateActive: {
    backgroundColor: "#EAB308",
    borderColor: "#EAB308",
  },
  buttonLateInactive: {
    backgroundColor: "white",
    borderColor: "#FDE047",
  },
  buttonAbsentActive: {
    backgroundColor: "#DC2626",
    borderColor: "#DC2626",
  },
  buttonAbsentInactive: {
    backgroundColor: "white",
    borderColor: "#FCA5A5",
  },
  buttonGoodActive: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  buttonGoodInactive: {
    backgroundColor: "white",
    borderColor: "#86EFAC",
  },
  buttonAverageActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  buttonAverageInactive: {
    backgroundColor: "white",
    borderColor: "#93C5FD",
  },
  buttonWeakActive: {
    backgroundColor: "#DC2626",
    borderColor: "#DC2626",
  },
  buttonWeakInactive: {
    backgroundColor: "white",
    borderColor: "#FCA5A5",
  },
  evaluationText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  evaluationTextActive: {
    color: "white",
  },
  evaluationTextGood: {
    color: "#16A34A",
  },
  evaluationTextAverage: {
    color: "#2563EB",
  },
  evaluationTextWeak: {
    color: "#DC2626",
  },
  buttonDisabled: {
    backgroundColor: "#F3F4F6",
    borderColor: "#D1D5DB",
    opacity: 0.6,
  },
  evaluationTextDisabled: {
    color: "#9CA3AF",
  },
  noteButton: {
    marginLeft: 8,
    backgroundColor: "white",
    borderColor: "#D1D5DB",
  },
  noteButtonActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#93C5FD",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    gap: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    minHeight: 100,
    backgroundColor: "white",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 8,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButton: {
    backgroundColor: "#DC2626",
  },
  saveButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
  cancelButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  cancelButtonText: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 14,
  },
});
