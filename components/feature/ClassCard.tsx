import { Clock, Home, MapPin, Trees } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Response } from "../../types/Operation/CoachAssignmentType";
import { formatTimeHM } from "../../utils/format";

interface ClassCardProps {
  schedule: Response;
  onClick?: () => void;
  showStats?: boolean;
}

const levelColors: Record<string, { bg: string; text: string }> = {
  BASIC: { bg: "#DBEAFE", text: "#1E40AF" },
  INTERMEDIATE: { bg: "#F3E8FF", text: "#7C3AED" },
  ADVANCED: { bg: "#FFEDD5", text: "#C2410C" },
  ADULT: { bg: "#CCFBF1", text: "#115E59" },
  "TEAM TIER 1": { bg: "#FCE7F3", text: "#BE185D" },
  "TEAM TIER 2": { bg: "#E0E7FF", text: "#4338CA" },
};

export function ClassCard({
  schedule,
  onClick,
  showStats = false,
}: ClassCardProps) {
  const LocationIcon =
    schedule.classSchedule.scheduleLocation === "Trong nhà" ? Home : Trees;
  const colors = levelColors[schedule.classSchedule.scheduleLevel] || {
    bg: "#F3F4F6",
    text: "#374151",
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onClick} activeOpacity={0.7}>
      <View style={styles.topSection}>
        <View style={styles.flex1}>
          <View style={styles.timeRow}>
            <Clock color="#DC2626" size={20} />
            <Text style={styles.time}>
              {schedule.classSchedule.startTime} -{" "}
              {schedule.classSchedule.endTime}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <LocationIcon color="#6B7280" size={16} />
              <Text style={styles.infoText}>
                {schedule.classSchedule.scheduleLocation === "Trong nhà"
                  ? "Trong nhà"
                  : "Ngoài trời"}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <MapPin color="#DC2626" size={16} />
              <Text style={styles.infoTextBold}>
                {schedule.classSchedule.branchName}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.levelBadge, { backgroundColor: colors.bg }]}>
          <Text style={[styles.levelText, { color: colors.text }]}>
            {schedule.classSchedule.scheduleLevel}
          </Text>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.leftInfo}>
          <View style={styles.shiftBadge}>
            <Text style={styles.shiftText}>
              Ca {schedule.classSchedule.scheduleId.charAt(4)}
            </Text>
          </View>
          <Text style={styles.weekday}>
            Thứ {schedule.classSchedule.weekday}
          </Text>
        </View>

        {showStats && (
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={[styles.dot, { backgroundColor: "#10B981" }]} />
              <Text style={styles.statText}>
                {formatTimeHM(schedule.classSchedule.startTime)}
              </Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.dot, { backgroundColor: "#EAB308" }]} />
              <Text style={styles.statText}>
                {formatTimeHM(schedule.classSchedule.endTime)}
              </Text>
            </View>
            {/* <View style={styles.statItem}>
              <View style={[styles.dot, { backgroundColor: "#EF4444" }]} />
              <Text style={styles.statText}>{schedule.absent}</Text>
            </View>
            <Text style={styles.totalText}>/ {schedule.totalStudents}</Text> */}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#DC2626",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  topSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  flex1: {
    flex: 1,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  time: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  infoRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#6B7280",
  },
  infoTextBold: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  levelText: {
    fontSize: 12,
    fontWeight: "600",
  },
  bottomSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  shiftBadge: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  shiftText: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "500",
  },
  weekday: {
    fontSize: 14,
    color: "#6B7280",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statText: {
    fontSize: 14,
    color: "#374151",
  },
  totalText: {
    fontSize: 14,
    color: "#6B7280",
  },
});
