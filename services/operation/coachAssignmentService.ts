import {
  CreateRequest,
  Response,
  UpdateRequest,
} from "@/types/Operation/CoachAssignmentType";
import axiosClient from "../axiosClient";

// API Response Wrapper Type
interface ApiResponse<T> {
  data: T;
  error: string | null;
  message: string;
  statusCode: number;
}

export const coachAssignmentService = {
  /**
   * Backend trả về String (text/plain)
   * return: "Phân công huấn luyện viên thành công"
   */
  createAssignment: async (createRequest: CreateRequest): Promise<string> => {
    const response = await axiosClient.post<string>(
      `/coach-assignments`,
      createRequest,
    );
    return response.data;
  },

  /**
   * Backend trả về String
   * return: "Cập nhật thông tin phân công thành công"
   */
  updateAssignment: async (
    assignmentId: string,
    updateRequest: UpdateRequest,
  ): Promise<string> => {
    const response = await axiosClient.put<string>(
      `/coach-assignments/${assignmentId}`,
      updateRequest,
    );
    return response.data;
  },

  /**
   * Backend trả về String
   * return: "Xóa phân công thành công"
   */
  deleteAssignment: async (assignmentId: string): Promise<string> => {
    const response = await axiosClient.delete<string>(
      `/coach-assignments/${assignmentId}`,
    );
    return response.data;
  },

  /**
   * Backend trả về List (Mảng) với wrapper
   * Response structure: { data: Response[], error: null, message: string, statusCode: 200 }
   * LƯU Ý: Phải .data.data để lấy mảng Response[]
   */
  getAssignments: async (coachId: string): Promise<Response[]> => {
    const response = await axiosClient.get<ApiResponse<Response[]>>(
      `/coach-assignments/coach/${coachId}`,
    );
    // Log the fetched data for debugging purposes
    // console.log("Fetched coach assignments:", response.data.data);
    return response.data.data;
  },
};
