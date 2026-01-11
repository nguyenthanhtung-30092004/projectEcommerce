import React from "react";
import img_banner_product_list from "../../assets/images/img_product_list_banner.webp";
const BannerProductList = () => {
  return (
    <div>
      <section className="relative">
        <img src={img_banner_product_list} alt="" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <h2 className="text-4xl font-semibold">Products</h2>
          <ul className="flex items-center gap-3 justify-center mt-2">
            <li>
              <a href="index.html">Home / </a>
            </li>
            <li>
              <a href="index.html">Products</a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default BannerProductList;
