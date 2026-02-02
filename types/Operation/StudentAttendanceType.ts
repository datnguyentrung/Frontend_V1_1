import { AttendanceStatus } from "@/enums/CoreEnums";
import { EvaluationStatus } from "@/enums/OperationEnums";

// ========================================================================
// RESPONSE DTOs (Dữ liệu Backend trả về cho Frontend)
// ========================================================================

/**
 * Response đầy đủ thông tin điểm danh học viên
 */
export interface Response {
  attendanceId: string; // UUID
  enrollmentId: string; // UUID

  // Thông tin học viên (Flatten để FE dễ hiển thị)
  studentId: string; // UUID
  studentName: string;

  // Thông tin buổi học
  classScheduleId: string;
  sessionDate: string; // Format: yyyy-MM-dd

  // Trạng thái điểm danh
  attendanceStatus: AttendanceStatus;
  checkInTime: string | null; // ISO timestamp
  recordedByCoachName: string | null; // Tên HLV đã điểm danh

  // Đánh giá
  evaluationStatus: EvaluationStatus | null;
  note: string | null;
  evaluatedByCoachName: string | null; // Tên HLV đã đánh giá

  updatedAt: string; // ISO timestamp
}

/**
 * Response đơn giản chỉ chứa thông tin cơ bản
 */
export interface SimpleResponse {
  attendanceId?: string; // UUID
  enrollmentId?: string; // UUID
  studentId: string; // UUID
  attendanceStatus?: AttendanceStatus;
  checkInTime?: string | null; // ISO timestamp
  recordedByCoachName?: string | null;

  evaluationStatus?: EvaluationStatus | null;
  evaluatedByCoachName?: string | null;
  note?: string | null;
}

// ========================================================================
// REQUEST DTOs (Dữ liệu Frontend gửi lên Backend)
// ========================================================================

/**
 * DTO dùng cho API "Điểm danh nhanh" (Mark All Present)
 * Hoặc tạo mới một danh sách điểm danh
 */
export interface BatchCreateRequest {
  classScheduleId: string; // Bắt buộc
  sessionDate: string; // Format: yyyy-MM-dd, bắt buộc
}

/**
 * DTO: ManualLogRequest
 * Tiếng Việt: Yêu cầu điểm danh thủ công (cho 1 học viên)
 * Mục đích: Dùng khi Admin muốn tạo trước dữ liệu xin nghỉ (EXCUSED),
 * hoặc HLV muốn sửa trạng thái của riêng 1 học viên cụ thể.
 */
export interface ManualLogRequest {
  studentId: string; // UUID, bắt buộc
  classScheduleId: string; // Bắt buộc
  sessionDate: string; // Format: yyyy-MM-dd, bắt buộc
  attendanceStatus: AttendanceStatus; // Bắt buộc - thường là EXCUSED hoặc PRESENT
  checkInTime?: string | null; // ISO timestamp, nullable. Nếu xin nghỉ thì null
  note?: string | null; // Lý do: "Về quê", "Ốm", ...
}

/**
 * DTO dùng để cập nhật trạng thái điểm danh của 1 học viên (PATCH)
 * Ví dụ: Sửa từ Vắng -> Có mặt, hoặc Đi muộn
 */
export interface UpdateStatusRequest {
  attendanceStatus: AttendanceStatus; // Bắt buộc
  checkInTime: string | null; // ISO timestamp, nullable
  // Lưu ý: Không truyền coachId ở đây để bảo mật.
  // Backend sẽ tự lấy ID của HLV đang đăng nhập từ Token.
}

/**
 * DTO dùng để cập nhật đánh giá/nhận xét (PATCH)
 * Tách riêng vì đôi khi HLV chấm điểm sau giờ học
 */
export interface UpdateEvaluationRequest {
  evaluationStatus?: EvaluationStatus | null;
  note?: string | null; // Max 500 ký tự
}

/**
 * DTO tổng hợp nếu muốn update cả 2 cùng lúc
 */
export interface FullUpdateRequest {
  attendanceStatus?: AttendanceStatus;
  evaluationStatus?: EvaluationStatus | null;
  note?: string | null;
}
