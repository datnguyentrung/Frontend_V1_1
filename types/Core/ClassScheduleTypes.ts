export interface ClassScheduleSummary {
  scheduleId: string;
  branchName: string;
  startTime: string | Date;
  endTime: string | Date;
  weekday: string;
}

export interface ClassScheduleDetail extends ClassScheduleSummary {
  branchId: number;

  scheduleLevel: string;
  scheduleShift: string;
  scheduleLocation: string;

  totalStudents: number;
  maxCapacity: number;
  note?: string;
}
