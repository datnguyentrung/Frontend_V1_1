import { Student } from "@/data/mockData";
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
  student: Student;
  onUpdate: (studentId: string, updates: Partial<Student>) => void;
}

export function StudentAttendanceRow({
  student,
  onUpdate,
}: StudentAttendanceRowProps) {
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [tempNote, setTempNote] = useState(student.note);

  const handleAttendanceChange = (status: "present" | "absent" | "late") => {
    onUpdate(student.id, { attendance: status });
  };

  const handleEvaluationChange = (evaluation: "good" | "average" | "weak") => {
    onUpdate(student.id, { evaluation });
  };

  const handleNoteSave = () => {
    onUpdate(student.id, { note: tempNote });
    setNoteDialogOpen(false);
  };

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    return parts[parts.length - 1].charAt(0).toUpperCase();
  };

  return (
    <>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(student.name)}</Text>
        </View>

        <View style={styles.nameContainer}>
          <Text style={styles.name} numberOfLines={1}>
            {student.name}
          </Text>
          {student.note && (
            <Text style={styles.note} numberOfLines={1}>
              {student.note}
            </Text>
          )}
        </View>

        <View style={styles.buttonsContainer}>
          {/* Attendance Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={[
                styles.button,
                student.attendance === "present"
                  ? styles.buttonPresentActive
                  : styles.buttonPresentInactive,
              ]}
              onPress={() => handleAttendanceChange("present")}
              activeOpacity={0.7}
            >
              <CheckCircle2
                color={student.attendance === "present" ? "white" : "#16A34A"}
                size={16}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                student.attendance === "late"
                  ? styles.buttonLateActive
                  : styles.buttonLateInactive,
              ]}
              onPress={() => handleAttendanceChange("late")}
              activeOpacity={0.7}
            >
              <Clock
                color={student.attendance === "late" ? "white" : "#EAB308"}
                size={16}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                student.attendance === "absent"
                  ? styles.buttonAbsentActive
                  : styles.buttonAbsentInactive,
              ]}
              onPress={() => handleAttendanceChange("absent")}
              activeOpacity={0.7}
            >
              <XCircle
                color={student.attendance === "absent" ? "white" : "#DC2626"}
                size={16}
              />
            </TouchableOpacity>
          </View>

          {/* Evaluation Buttons */}
          <View style={[styles.buttonGroup, { marginLeft: 8 }]}>
            <TouchableOpacity
              style={[
                styles.button,
                student.evaluation === "good"
                  ? styles.buttonGoodActive
                  : styles.buttonGoodInactive,
              ]}
              onPress={() => handleEvaluationChange("good")}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.evaluationText,
                  student.evaluation === "good"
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
                student.evaluation === "average"
                  ? styles.buttonAverageActive
                  : styles.buttonAverageInactive,
              ]}
              onPress={() => handleEvaluationChange("average")}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.evaluationText,
                  student.evaluation === "average"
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
                student.evaluation === "weak"
                  ? styles.buttonWeakActive
                  : styles.buttonWeakInactive,
              ]}
              onPress={() => handleEvaluationChange("weak")}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.evaluationText,
                  student.evaluation === "weak"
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
              student.note ? styles.noteButtonActive : null,
            ]}
            onPress={() => setNoteDialogOpen(true)}
            activeOpacity={0.7}
          >
            <StickyNote
              color={student.note ? "#2563EB" : "#6B7280"}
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
            <Text style={styles.modalTitle}>Ghi chú - {student.name}</Text>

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
                  setTempNote(student.note);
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
  },
  note: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  buttonsContainer: {
    flexDirection: "row",
    alignItems: "center",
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
