import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const useAuthen = (isLogin) => {
  const navigate = useNavigate();
  const requireAuth = (action) => {
    if (isLogin) {
      action();
      toast.success("Thêm sản phẩm thành công!", {
        autoClose: 500,
      });
    } else {
      navigate("/login");
    }
  };

  return { requireAuth };
};

export default useAuthen;
