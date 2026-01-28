import * as Application from "expo-application";
import { Platform } from "react-native";

/**
 * Lấy ID định danh thiết bị
 * - Android: Trả về ANDROID_ID (bền vững, reset khi factory reset máy)
 * - iOS: Trả về IDFV (Identifier for Vendor - reset khi xóa hết app của cùng vendor)
 * @returns string | null
 */
export const getDeviceId = async (): Promise<string | null> => {
  try {
    if (Platform.OS === "android") {
      // Trên Android lấy được luôn không cần async, nhưng để đồng bộ ta cứ return
      return Application.getAndroidId();
    } else {
      // Trên iOS phải dùng hàm async
      const iosId = await Application.getIosIdForVendorAsync();
      return iosId;
    }
  } catch (error) {
    console.error("Lỗi lấy Device ID:", error);
    return null;
  }
};
