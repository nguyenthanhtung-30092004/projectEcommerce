import axios from "axios";
import { API_GET_ALL_PRODUCT } from "../utils/constants/api";

const apiServiceProduct = {
  getAllProduct: async (params) => {
    return await axios.get(`${API_GET_ALL_PRODUCT}/search?`, {
      params,
    });
  },
};

export default apiServiceProduct;
