import { Belt } from "@/enums/CoreEnums";
import { UserStatus } from '../../enums/SecurityEnums';

export interface UserInfo {
  idUser: string;
  idAccount: string;
  idRole: string;
}

export interface UserProfile {
  birthDate: string | Date;
  isActive: boolean;
  name: string;
  phone: string;
  belt: Belt;
}

export interface UserRes extends UserInfo, UserProfile {}

export interface UserBase {
  phoneNumber: string;
  password: string;
  idDevice: string;
}

export interface UserLogin {
  userId: string;
  status: UserStatus;
  role: string;
  startDate: string | Date;
}
