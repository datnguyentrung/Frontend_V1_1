import { ApiResponse } from "@/types/ApiType";
import {
  BatchCreateRequest,
  ManualLogRequest,
  Response,
  UpdateEvaluationRequest,
  UpdateStatusRequest,
} from "@/types/Operation/StudentAttendanceType";
import axiosClient from "../axiosClient";

export const studentAttendanceService = {
  /**
   * Tạo mới một bản ghi điểm danh học viên
   * @param request
   * @returns
   */
  createAttendanceRecord: async (
    request: ManualLogRequest,
  ): Promise<ApiResponse<Response>> => {
    const response = await axiosClient.post<ApiResponse<Response>>(
      "/student-attendance",
      request,
    );
    return response.data;
  },

  /**
   * Khởi tạo danh sách điểm danh cho một buổi học
   * @param request
   * @returns
   */
  initializeAttendance: async (
    request: BatchCreateRequest,
  ): Promise<ApiResponse<Response[]>> => {
    const response = await axiosClient.post<ApiResponse<Response[]>>(
      "/student-attendance/batch-init",
      request,
    );
    return response.data;
  },

  /**
   * Lọc danh sách điểm danh học viên theo buổi học và ngày học
   * @param classScheduleId
   * @param sessionDate
   * @returns
   */
  filterAttendanceRecords: async (
    classScheduleId: string,
    sessionDate: string,
  ): Promise<Response[]> => {
    const response = await axiosClient.get<ApiResponse<Response[]>>(
      "/student-attendance/filter",
      {
        params: {
          classScheduleId,
          sessionDate,
        },
      },
    );
    return response.data.data;
  },

  /**
   * Backend trả về String (text/plain)
   * return: "Cập nhật điểm danh học viên thành công"
   */
  updateAttendanceStatus: async (
    attendanceId: string,
    request: UpdateStatusRequest,
  ): Promise<string> => {
    const response = await axiosClient.patch<string>(
      `/student-attendance/${attendanceId}/status`,
      request,
    );
    return response.data;
  },

  updateAttendanceEvaluation: async (
    attendanceId: string,
    request: UpdateEvaluationRequest,
  ): Promise<string> => {
    const response = await axiosClient.patch<string>(
      `/student-attendance/${attendanceId}/evaluation`,
      request,
    );
    return response.data;
  },
};
