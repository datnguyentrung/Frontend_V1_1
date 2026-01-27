/**
 * Student Types
 * Các interface và enum liên quan đến Student (Học viên)
 */

import { Belt, StudentStatus } from "../../enums/CoreEnums";

/**
 * DTO cho việc tạo mới Student
 */
export interface StudentCreate {
  /** Mã số liên đoàn (có thể chưa có khi mới tạo) */
  nationalCode?: string;

  /** Trạng thái học viên (bắt buộc) */
  studentStatus: StudentStatus;

  /** Họ tên học viên (bắt buộc, 2-100 ký tự) */
  fullName: string;

  /** Ngày nhập học (định dạng: yyyy-MM-dd) */
  startDate: string | Date;

  /** ID cơ sở (Branch) */
  branchId: number;

  /** Số điện thoại (định dạng Việt Nam) */
  phoneNumber: string;

  /** Ngày sinh (định dạng: yyyy-MM-dd) */
  birthDate: string | Date;

  /** Đai/Trình độ hiện tại */
  belt: Belt;
}

/**
 * DTO cho việc cập nhật thông tin Student
 * Các field nullable sẽ không được cập nhật nếu không được gửi lên
 */
export interface StudentUpdate {
  /** ID học viên (bắt buộc) */
  userId: string;

  /** Số điện thoại (định dạng Việt Nam) */
  phoneNumber?: string;

  /** Ngày sinh (định dạng: yyyy-MM-dd) */
  birthDate?: string | Date;

  /** Đai/Trình độ */
  belt?: Belt;

  /** Mã số CCCD/CMND (tối đa 50 ký tự) */
  nationalCode?: string;

  /** Họ tên (2-100 ký tự) */
  fullName?: string;

  /** Ngày nhập học (định dạng: yyyy-MM-dd) */
  startDate?: string | Date;

  /** Trạng thái học viên */
  studentStatus?: StudentStatus;

  /** ID cơ sở */
  branchId?: number;
}

/**
 * DTO trả về thông tin chi tiết Student
 * Bao gồm thông tin từ Student và User (parent class)
 */
export interface StudentDetail {
  // === Thông tin từ User (Base Entity) ===
  /** ID người dùng (UUID) */
  userId: string;

  /** Ngày sinh (định dạng: yyyy-MM-dd) */
  birthDate: string | Date;

  /** Số điện thoại */
  phoneNumber: string;

  /** Đai/Trình độ hiện tại */
  belt: Belt;

  /** Trạng thái tài khoản hệ thống (ACTIVE, BANNED, etc.) */
  status: string; // UserStatus

  /** Ngày tạo tài khoản (ISO 8601 format) */
  createdAt: string | Date;

  /** Ngày cập nhật cuối (ISO 8601 format) */
  updatedAt: string | Date;

  /** Lần đăng nhập cuối (ISO 8601 format) */
  lastLoginAt: string | null;

  /** Tên role (STUDENT, TEACHER, ADMIN, etc.) */
  roleName: string;

  // === Thông tin từ Student (Child Entity) ===
  /** Mã học viên */
  studentCode: string;

  /** Mã số CCCD/CMND */
  nationalCode: string | null;

  /** Họ tên đầy đủ */
  fullName: string;

  /** Ngày nhập học (định dạng: yyyy-MM-dd) */
  startDate: string | Date;

  /** Trạng thái học tập (ACTIVE, RESERVED, DROPPED) */
  studentStatus: StudentStatus;

  // === Thông tin Branch (Related Entity) ===
  /** ID cơ sở */
  branchId: number;

  /** Tên cơ sở */
  branchName: string;

  /** Địa chỉ cơ sở */
  branchAddress: string;
}

/**
 * DTO trả về thông tin tóm tắt Student cho danh sách
 */
export interface StudentSummary {
  /** ID người dùng (UUID) */
  userId: string;

  /** Họ tên đầy đủ */
  fullName: string;

  /** Email */
  email: string;

  /** Mã học viên */
  code: string;
}
