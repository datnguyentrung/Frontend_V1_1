export interface ClassScheduleSummary {
  scheduleId: string;
  scheduleLocation: "Trong nhà" | "Ngoài trời" | "Trực tuyến";
  scheduleLevel: string;
  branchName: string;

  startTime: string | Date;
  endTime: string | Date;
  weekday: string;
}

export interface ClassScheduleDetail extends ClassScheduleSummary {
  branchId: number;

  scheduleShift: "Ca 1" | "Ca 2";

  totalStudents: number;
  maxCapacity: number;
  note?: string;
}
