import { ApiResponse } from "@/types/ApiType";
import {
  CreateRequest,
  Response,
  SimpleResponse,
  UpdateRequest,
} from "../../types/Operation/StudentEnrollmentType";
import axiosClient from "../axiosClient";

export const studentEnrollmentService = {
  /**
   * Backend trả về String (text/plain)
   * return: "Ghi danh học viên thành công"
   */
  enrollStudent: async (createdRequest: CreateRequest): Promise<string> => {
    const response = await axiosClient.post<string>(
      `/student-enrollments`,
      createdRequest,
    );
    return response.data;
  },

  /**
   * Backend trả về String
   * return: "Hủy ghi danh học viên thành công"
   */
  updateEnrollment: async (
    enrollmentId: string,
    request: UpdateRequest,
  ): Promise<string> => {
    const response = await axiosClient.put<string>(
      `/student-enrollments/${enrollmentId}`,
      request,
    );
    return response.data;
  },

  /**
   * Backend trả về String
   * return: "Xóa ghi danh học viên thành công"
   */
  deleteEnrollment: async (enrollmentId: string): Promise<string> => {
    const response = await axiosClient.delete<string>(
      `/student-enrollments/${enrollmentId}`,
    );
    return response.data;
  },

  /**
   * Backend trả về List (Mảng) với wrapper
   * Response structure: { data: Response[], error: null, message: string, statusCode: 200 }
   * LƯU Ý: Phải .data.data để lấy mảng Response[]
   */
  getEnrollments: async (studentId: string): Promise<SimpleResponse[]> => {
    const response = await axiosClient.get<ApiResponse<SimpleResponse[]>>(
      `/student-enrollments/student/${studentId}`,
    );
    return response.data.data;
  },

  getDetailedEnrollments: async (studentId: string): Promise<Response[]> => {
    const response = await axiosClient.get<ApiResponse<Response[]>>(
      `/student-enrollments/student/${studentId}/detailed`,
    );
    return response.data.data;
  },

  getEnrollmentsByClassId: async (
    classScheduleId: string,
  ): Promise<SimpleResponse[]> => {
    const response = await axiosClient.get<ApiResponse<SimpleResponse[]>>(
      `/student-enrollments/class-schedule/${classScheduleId}`,
    );
    return response.data.data;
  },
};
