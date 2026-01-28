import { Filter } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface QuickFiltersProps {
  branchLists: string[];
  selectedBranch: string;
  selectedShift: string;
  onBranchChange: (branch: string) => void;
  onShiftChange: (shift: string) => void;
}

// Helper function to convert "Cơ sở 1" -> "CS 1"
const getShortBranchName = (branchName: string): string => {
  if (branchName === "Tất cả") return "Tất cả";
  const match = branchName.match(/Cơ sở (\d+)/);
  return match ? `CS ${match[1]}` : branchName;
};

const shiftMap: { [key: string]: string } = {
  "Tất cả": "Tất cả",
  "Ca 1": "1",
  "Ca 2": "2",
};
const shifts = Object.keys(shiftMap);

export function QuickFilters({
  branchLists,
  selectedBranch,
  selectedShift,
  onBranchChange,
  onShiftChange,
}: QuickFiltersProps) {
  // Add "Tất cả" to the beginning if not present
  const branches = branchLists.includes("Tất cả")
    ? branchLists
    : ["Tất cả", ...branchLists];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Filter color="#4B5563" size={16} />
        <Text style={styles.headerText}>Bộ lọc nhanh</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Cơ sở</Text>
        <View style={styles.buttonRow}>
          {branches.map((branch) => (
            <TouchableOpacity
              key={branch}
              style={[
                styles.button,
                selectedBranch === branch && styles.buttonSelected,
              ]}
              onPress={() => onBranchChange(branch)}
            >
              <Text
                style={[
                  styles.buttonText,
                  selectedBranch === branch && styles.buttonTextSelected,
                ]}
              >
                {getShortBranchName(branch)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Ca dạy</Text>
        <View style={styles.buttonRow}>
          {shifts.map((shift) => (
            <TouchableOpacity
              key={shift}
              style={[
                styles.button,
                selectedShift === shiftMap[shift] && styles.buttonSelected,
              ]}
              onPress={() => onShiftChange(shiftMap[shift])}
            >
              <Text
                style={[
                  styles.buttonText,
                  selectedShift === shiftMap[shift] &&
                    styles.buttonTextSelected,
                ]}
              >
                {shift}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  section: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    color: "#6B7280",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "white",
  },
  buttonSelected: {
    backgroundColor: "#DC2626",
    borderColor: "#DC2626",
  },
  buttonText: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "500",
  },
  buttonTextSelected: {
    color: "white",
  },
});
