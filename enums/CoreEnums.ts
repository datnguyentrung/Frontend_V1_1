// Attendance Status với code tương ứng
export enum AttendanceStatus {
  PRESENT = "X", // Có mặt
  ABSENT = "V", // Vắng mặt (Không phép)
  EXCUSED = "P", // Vắng có phép (Permission)
  MAKEUP = "B", // Học bù
  LATE = "M", // Đi muộn
}

// Belt levels
export enum Belt {
  C10 = "C10",
  C9 = "C9",
  C8 = "C8",
  C7 = "C7",
  C6 = "C6",
  C5 = "C5",
  C4 = "C4",
  C3 = "C3",
  C2 = "C2",
  C1 = "C1",
  D1 = "D1",
  D2 = "D2",
  D3 = "D3",
  D4 = "D4",
  D5 = "D5",
  D6 = "D6",
  D7 = "D7",
  D8 = "D8",
  D9 = "D9",
  D10 = "D10",
}

// Branch Status
export enum BranchStatus {
  OPERATING = "OPERATING", // Đang hoạt động
  CLOSED = "CLOSED", // Đã đóng cửa
  MAINTENANCE = "MAINTENANCE", // Bảo trì
}

// Coach Status
export enum CoachStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  SUSPENDED = "SUSPENDED",
  RETIRED = "RETIRED",
}

// Schedule Level with display names
export enum ScheduleLevel {
  BASIC = "BASIC", // Lớp Cơ Bản
  KID = "KID", // Lớp Kid
  ADULT = "ADULT", // Lớp Người Lớn
  ASSISTANT = "ASSISTANT", // Lớp Trợ Giảng
  PERFORMANCE = "PERFORMANCE", // Lớp Biểu Diễn
  DAN = "DAN", // Lớp Đẳng

  // Đội tuyển đối kháng (Sparring/Kumite)
  SPARRING_TEAM_TIER_1 = "SPARRING_TEAM_TIER_1", // Đội Tuyển Đối Kháng Tuyến 1
  SPARRING_TEAM_TIER_2 = "SPARRING_TEAM_TIER_2", // Đội Tuyển Đối Kháng Tuyến 2
  SPARRING_TEAM_TIER_3 = "SPARRING_TEAM_TIER_3", // Đội Tuyển Đối Kháng Tuyến 3

  // Đội tuyển quyền (Forms/Poomsae/Kata)
  FORMS_TEAM_TIER_1 = "FORMS_TEAM_TIER_1", // Đội Tuyển Quyền Tuyến 1
  FORMS_TEAM_TIER_2 = "FORMS_TEAM_TIER_2", // Đội Tuyển Quyền Tuyến 2
  FORMS_TEAM_TIER_3 = "FORMS_TEAM_TIER_3", // Đội Tuyển Quyền Tuyến 3
}

// Helper function to get display name for ScheduleLevel
export const ScheduleLevelDisplayNames: Record<ScheduleLevel, string> = {
  [ScheduleLevel.BASIC]: "Lớp Cơ Bản",
  [ScheduleLevel.KID]: "Lớp Kid",
  [ScheduleLevel.ADULT]: "Lớp Người Lớn",
  [ScheduleLevel.ASSISTANT]: "Lớp Trợ Giảng",
  [ScheduleLevel.PERFORMANCE]: "Lớp Biểu Diễn",
  [ScheduleLevel.DAN]: "Lớp Đẳng",
  [ScheduleLevel.SPARRING_TEAM_TIER_1]: "Đội Tuyển Đối Kháng Tuyến 1",
  [ScheduleLevel.SPARRING_TEAM_TIER_2]: "Đội Tuyển Đối Kháng Tuyến 2",
  [ScheduleLevel.SPARRING_TEAM_TIER_3]: "Đội Tuyển Đối Kháng Tuyến 3",
  [ScheduleLevel.FORMS_TEAM_TIER_1]: "Đội Tuyển Quyền Tuyến 1",
  [ScheduleLevel.FORMS_TEAM_TIER_2]: "Đội Tuyển Quyền Tuyến 2",
  [ScheduleLevel.FORMS_TEAM_TIER_3]: "Đội Tuyển Quyền Tuyến 3",
};

// Schedule Location
export enum ScheduleLocation {
  INDOOR = "INDOOR", // Trong Nhà
  OUTDOOR = "OUTDOOR", // Ngoài Trời
  ONLINE = "ONLINE", // Trực Tuyến
}

// Helper function to get display name for ScheduleLocation
export const ScheduleLocationDisplayNames: Record<ScheduleLocation, string> = {
  [ScheduleLocation.INDOOR]: "Trong Nhà",
  [ScheduleLocation.OUTDOOR]: "Ngoài Trời",
  [ScheduleLocation.ONLINE]: "Trực Tuyến",
};

// Schedule Shift
export enum ScheduleShift {
  CA_1 = "CA_1", // Ca 1
  CA_2 = "CA_2", // Ca 2
}

// Helper function to get display name for ScheduleShift
export const ScheduleShiftDisplayNames: Record<ScheduleShift, string> = {
  [ScheduleShift.CA_1]: "Ca 1",
  [ScheduleShift.CA_2]: "Ca 2",
};

// Schedule Status
export enum ScheduleStatus {
  ACTIVE = "ACTIVE", // hoạt động
  INACTIVE = "INACTIVE", // không hoạt động
}

// Student Status
export enum StudentStatus {
  ACTIVE = "ACTIVE", // HOẠT ĐỘNG
  RESERVED = "RESERVED", // BẢO LƯU
  DROPPED = "DROPPED", // NGHỈ HỌC
}

// Weekday with code and label
export enum Weekday {
  MONDAY = 2,
  TUESDAY = 3,
  WEDNESDAY = 4,
  THURSDAY = 5,
  FRIDAY = 6,
  SATURDAY = 7,
  SUNDAY = 1,
}

// Helper function to get label for Weekday
export const WeekdayLabels: Record<Weekday, string> = {
  [Weekday.MONDAY]: "Thứ Hai",
  [Weekday.TUESDAY]: "Thứ Ba",
  [Weekday.WEDNESDAY]: "Thứ Tư",
  [Weekday.THURSDAY]: "Thứ Năm",
  [Weekday.FRIDAY]: "Thứ Sáu",
  [Weekday.SATURDAY]: "Thứ Bảy",
  [Weekday.SUNDAY]: "Chủ Nhật",
};

// Helper function to get Weekday from code
export const getWeekdayFromCode = (code: number): Weekday | undefined => {
  return Object.values(Weekday).find((day) => day === code) as
    | Weekday
    | undefined;
};
