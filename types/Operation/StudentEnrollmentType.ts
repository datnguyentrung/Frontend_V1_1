import {StudentEnrollmentStatus} from "@/enums/OperationEnums";
import { StudentSummary } from '../Core/StudentTypes';
import { ClassScheduleSummary } from '../Core/ClassScheduleTypes';

export interface CreateRequest{
  studentId: string;
  scheduleIds: string[];
  joinDate: string | Date;
  note?: string | null;
}

export interface UpdateRequest{
  status: StudentEnrollmentStatus;
  leaveDate?: string | Date | null;
  joinDate?: string | Date | null;
  note?: string | null;
}

export interface Response{
  enrollmentId: string;
  student: StudentSummary;
  classSchedule: ClassScheduleSummary;

  joinDate: string | Date | null;
  leaveDate: string | Date | null;

  status: StudentEnrollmentStatus;
  note: string | null;

  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface SimpleResponse{
  enrollmentId: string;
  studentSummary: StudentSummary;
  classScheduleSummary: ClassScheduleSummary;
  joinDate: string | Date | null;
  status: StudentEnrollmentStatus;
}
