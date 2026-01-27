// Belt Promotion Result
export enum BeltPromotionResult {
  PASSED = "PASSED",
  FAILED = "FAILED",
  PENDING = "PENDING",
}

// Coach Assignment Status với mô tả chi tiết
export enum CoachAssignmentStatus {
  /**
   * 🟢 ĐANG GIẢNG DẠY
   * HLV đang phụ trách lớp này bình thường.
   * Dữ liệu này sẽ được dùng để tính lương/chấm công hàng tháng.
   */
  ACTIVE = "ACTIVE",

  /**
   * 🟡 TẠM NGƯNG / BẢO LƯU
   * HLV tạm thời không dạy lớp này trong một khoảng thời gian ngắn
   * (Ví dụ: Bị chấn thương, đi thi đấu, nghỉ phép, việc riêng).
   * Hệ thống sẽ không tính công trong thời gian này, nhưng chưa cắt hẳn assignment.
   */
  SUSPENDED = "SUSPENDED",

  /**
   * 🔵 HOÀN THÀNH
   * Nhiệm vụ kết thúc một cách tự nhiên và tốt đẹp.
   * Ví dụ: Lớp học kết thúc khóa, hoặc HLV chuyển sang dạy lớp khác theo kế hoạch.
   */
  COMPLETED = "COMPLETED",

  /**
   * 🔴 CHẤM DỨT / HỦY BỎ
   * Nhiệm vụ bị dừng đột ngột hoặc cưỡng chế.
   * Ví dụ: HLV bị kỷ luật, HLV tự ý bỏ lớp, hoặc lớp bị giải tán giữa chừng.
   */
  TERMINATED = "TERMINATED",

  /**
   * ⚪ DỰ KIẾN (Optional)
   * Đã lên lịch phân công nhưng chưa đến ngày bắt đầu dạy.
   * Dùng cho việc Admin sắp xếp lịch giảng dạy cho tháng sau.
   */
  PENDING = "PENDING",
}

// Helper function to get description for CoachAssignmentStatus
export const CoachAssignmentStatusDescriptions: Record<
  CoachAssignmentStatus,
  string
> = {
  [CoachAssignmentStatus.ACTIVE]: "Đang giảng dạy",
  [CoachAssignmentStatus.SUSPENDED]: "Tạm ngưng",
  [CoachAssignmentStatus.COMPLETED]: "Hoàn thành nhiệm vụ",
  [CoachAssignmentStatus.TERMINATED]: "Chấm dứt",
  [CoachAssignmentStatus.PENDING]: "Chờ nhận lớp",
};

// Coach Timesheet Status
export enum CoachTimesheetStatus {
  PENDING = "PENDING", // Chờ duyệt
  APPROVED = "APPROVED", // Đã duyệt
  REJECTED = "REJECTED", // Bị từ chối
}

// Evaluation Status với display name
export enum EvaluationStatus {
  PENDING = "P", // Chờ đánh giá
  GOOD = "T", // Tốt
  AVERAGE = "TB", // Trung bình
  WEAK = "Y", // Yếu
}

// Helper function to get full description for EvaluationStatus
export const EvaluationStatusLabels: Record<EvaluationStatus, string> = {
  [EvaluationStatus.PENDING]: "Chờ đánh giá",
  [EvaluationStatus.GOOD]: "Tốt",
  [EvaluationStatus.AVERAGE]: "Trung bình",
  [EvaluationStatus.WEAK]: "Yếu",
};

// Student Enrollment Status
export enum StudentEnrollmentStatus {
  ACTIVE = "ACTIVE", // Đang học
  RESERVED = "RESERVED", // Bảo lưu
  TRANSFERRED = "TRANSFERRED", // Chuyển lớp
  DROPPED = "DROPPED", // Nghỉ học
}
