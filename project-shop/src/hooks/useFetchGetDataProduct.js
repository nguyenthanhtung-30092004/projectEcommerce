import { useEffect, useState } from "react";
import apiServiceCategory from "../services/apiServicesCategory";
import apiServiceProduct from "../services/apiServicesProduct";

const useFetchGetDataProduct = (category, filterParam) => {
  const [product, setProduct] = useState([]);
  const [totalProduct, setTotalProduct] = useState(0);
  useEffect(() => {
    const fetchDataProductByCategory = async () => {
      const res = await apiServiceCategory.getProductByCategory(category);
      if (res.status === 200) {
        setProduct(res.data.products);
        setTotalProduct(res.data.total);
      }
    };

    const fetchDataAllProduct = async () => {
      const res = await apiServiceProduct.getAllProduct(filterParam);
      setProduct(res.data.products);
      setTotalProduct(res.data.total);
    };
    category ? fetchDataProductByCategory() : fetchDataAllProduct();
  }, [category, filterParam]);
  return {
    product,
    totalProduct,
  };
};
export default useFetchGetDataProduct;
