import { ScheduleView } from "@/components/feature/ScheduleView";
import { router } from "expo-router";

export default function ScheduleScreen() {
  const handleClassClick = (id: string) => {
    router.push({ pathname: "/class-detail/[id]", params: { id } });
  };

  return <ScheduleView onClassClick={handleClassClick} />;
}
