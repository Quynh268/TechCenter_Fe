import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const loaiBaiThiService = {
    getAllLoaiBaiThi: async () => {
        const res = await https.get<Interface.LoaiBaiThi[]>(
            "LoaiBaiThi/GetAllLoaiBaiThi",
        );
        return res;
    },
};
