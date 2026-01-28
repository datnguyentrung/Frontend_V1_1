export interface ClassScheduleSummary {
  scheduleId: string;
  scheduleLocation: "Trong nhà" | "Ngoài trời" | "Trực tuyến";
  scheduleLevel: string;
  scheduleShift: string;
  branchName: string;

  startTime: string;
  endTime: string;
  weekday: string;
}

export interface ClassScheduleDetail extends ClassScheduleSummary {
  branchId: number;

  totalStudents: number;
  maxCapacity: number;
  note?: string;
}
