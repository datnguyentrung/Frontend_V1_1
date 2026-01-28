import { CoachAssignmentStatus } from '@/enums/OperationEnums';
import { CoachSummary } from '../Core/CoachTypes';
import { ClassScheduleSummary } from '../Core/ClassScheduleTypes';

export interface CreateRequest {
  coachId: string;
  scheduleIds: string[];
  assignmentDate: string | Date;
  endDate: string | Date;
  note?: string;
}

export interface UpdateRequest {
  status: CoachAssignmentStatus;
  assignmentDate: string | Date;
  endDate: string | Date;
  note?: string;
}

export interface Response {
  assignmentId: string;
  coach: CoachSummary;
  classSchedule: ClassScheduleSummary;
  assignmentDate: string | Date;
  endDate: string | Date;
  status: CoachAssignmentStatus;
  note?: string;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface SimpleResponse {
  assignmentId: string;
  coach: CoachSummary;
  assignedDate: string | Date;
  status: CoachAssignmentStatus;
}
