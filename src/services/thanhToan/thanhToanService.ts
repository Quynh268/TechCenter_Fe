import { https } from "../../config/apiService";

export const thanhToanService = {
  taoThanhToanVnPay: async (data: any) => {
    const res = await https.post<any>(
      "ThanhToanPay/TaoThanhToanVnPay",
      data
    );
    return res;
  },
};
