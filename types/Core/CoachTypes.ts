export interface CoachCreate {
  coachStatus: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "RETIRED";
  fullName: string;
  phoneNumber: string;
  birthDate: string | Date
  belt: string;
}

export interface CoachUpdate {
  userId: string;
  phoneNumber?: string;
  birthDate?: string | Date
  belt?: string;
  nationalCode?: string;
  fullName?: string;
  coachStatus?: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "RETIRED";
}

export interface CoachDetail {
  userId: string;
  birthDate: string | Date
  phoneNumber: string
  belt: string;
  status: "ACTIVE" | "BANNED" | "PENDING" | "DEACTIVATED";

  createdAt: string | Date
  updatedAt: string | Date
  lastLoginAt: string | Date | null;

  roleName: string;
  staffCode: string;
  fullName: string;
  coachStatus: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "RETIRED";
}

export interface CoachSummary {
  userId: string;
  fullName: string;
  staffCode: string;
}
