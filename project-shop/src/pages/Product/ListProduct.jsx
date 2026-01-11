import React, { useEffect, useReducer, useState } from "react";
import BannerProductList from "./BannerProductList";
import useFetchDataGetAllCategory from "../../hooks/useFetchDataGetAllCategory";
import useFetchGetDataProduct from "../../hooks/useFetchGetDataProduct";
import BoxProduct from "../../components/BoxProduct/BoxProduct";
import ico_search from "../../assets/images/ico_search.png";

import {
  filterProductReducer,
  initialState,
  TYPE_ACTION,
} from "./Reducer/filterProduct";
import { Pagination } from "@mui/material";
import useHandleChange from "../../hooks/useHandleChange";
import { current } from "@reduxjs/toolkit";
import useDebounce from "../../hooks/useDebounce";

const ListProduct = () => {
  const [category, setCategory] = useState("");
  const { categories } = useFetchDataGetAllCategory();
  const [filterProduct, dispatch] = useReducer(
    filterProductReducer,
    initialState
  );

  const { formData, handleChange } = useHandleChange({ valueSearch: "" });
  const { product, totalProduct } = useFetchGetDataProduct(
    category,
    filterProduct
  );
  const currentPage = Math.floor(filterProduct.skip / filterProduct.limit) + 1;
  const debouncedValue = useDebounce(formData.valueSearch, 500);
  const handleChangeSort = (e) => {
    if (!e.target.value) {
      dispatch({
        type: TYPE_ACTION.CHANGE_SORT,
        payload: { sortBy: "", order: "" },
      });
      return;
    }
    const [sortBy, order] = e.target.value.split(",");
    dispatch({
      type: TYPE_ACTION.CHANGE_SORT,
      payload: { sortBy, order },
    });
    dispatch({
      type: TYPE_ACTION.CHANGE_PAGE,
      payload: { skip: 0 },
    });
  };
  const handleChangePage = (page) => {
    dispatch({
      type: TYPE_ACTION.CHANGE_PAGE,
      payload: {
        skip: (page - 1) * 9,
      },
    });
  };

  useEffect(() => {
    dispatch({
      type: TYPE_ACTION.CHANGE_QUERY,
      payload: debouncedValue,
    });
    dispatch({
      type: TYPE_ACTION.CHANGE_PAGE,
      payload: { skip: 0 },
    });
  }, [debouncedValue]);

  console.log(debouncedValue, "formData");
  return (
    <div className="bg-[#EBEBE9]">
      <BannerProductList />
      <section className="pt-12 pb-12">
        <div className="container">
          <div className="lg:grid grid-cols-5">
            <div className="col-span-1 p-0 lg:p-4">
              <div className="">
                <h2 className="text-lg font-semibold">Category</h2>
                <ul className="mt-4 space-y-3">
                  <li>
                    <p
                      className={`cursor-pointer ${
                        category
                          ? "text-black"
                          : "text-whiter bg-black text-white font-bold"
                      } hover:text-white rounded-[15px] text-center py-[10px] hover:bg-black w-[180px] inline-block`}
                      onClick={() => setCategory("")}
                    >
                      ALL
                    </p>
                  </li>
                  {categories.map((item) => (
                    <li key={item.name}>
                      <p
                        onClick={() => {
                          setCategory(item.slug);
                          dispatch({
                            type: TYPE_ACTION.CHANGE_PAGE,
                            payload: { skip: 0 },
                          });
                        }}
                        className={`cursor-pointer ${
                          item.slug === category
                            ? "text-white  text-center bg-black font-bold"
                            : ""
                        } hover:text-white text-center rounded-[15px] py-[10px] hover:bg-black w-[180px] inline-block`}
                      >
                        {item.slug}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-4 mt-6 lg:mt-0">
              <div className="flex items-center justify-between">
                <div className="py-2 px-3 bg-white rounded-full cursor-pointer w-max">
                  <select
                    onChange={handleChangeSort}
                    className="w-full focus:outline-none text-sm"
                  >
                    <option value="">Mặc định</option>
                    <option value="price,asc">Price, low to high</option>
                    <option value="price,desc">Price, high to low</option>
                    <option value="title,asc">A-Z</option>
                    <option value="title,desc">Z-A</option>
                  </select>
                </div>

                <div className="w-[500px] ml-[42.475px] relative lg:mr-20 hidden xl:block">
                  <input
                    className="search-input h-10 border border-black w-[500px] rounded-full pl-10 pr-4 focus:border-blue-500 focus:border-[2.5px] focus:outline-none"
                    type="text"
                    placeholder="Search..."
                    onChange={handleChange}
                    name="valueSearch"
                  />
                  <div className="size-5 absolute left-3 top-1/2 -translate-y-1/2">
                    <img className="image" src={ico_search} alt="Icon Search" />
                  </div>
                </div>
              </div>
              <ul className="lg:grid grid-cols-3 gap-5 mt-9 space-y-3 lg:space-y-0">
                {product.map((item) => (
                  <BoxProduct key={item.id} data={item} />
                ))}
              </ul>

              <div className="mt-10 flex items-center justify-center">
                <Pagination
                  sx={{
                    "& .MuiPaginationItem-root": {
                      color: "black",
                      "&: hover": { backgroundColor: "black", color: "white" },
                    },
                    // Màu chữ đỏ
                    "& .Mui-selected": {
                      backgroundColor: "black",
                      color: "white",
                    }, // Màu khi được chọn
                    "& .MuiPaginationItem-ellipsis": { fontSize: "20px" }, // Cỡ chữ của dấu ...
                  }}
                  page={currentPage}
                  count={Math.ceil(totalProduct / filterProduct.limit)}
                  onChange={(e, page) => handleChangePage(page)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ListProduct;
