import { AttendanceHub } from "@/components/feature/AttendanceHub";
import { router } from "expo-router";

export default function AttendanceScreen() {
  return (
    <AttendanceHub
      onClassClick={(id) =>
        router.push({ pathname: "/class-detail/[id]", params: { id } })
      }
    />
  );
}
