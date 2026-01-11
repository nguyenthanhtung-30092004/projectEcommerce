export const initialState = {
  q: "",
  limit: 9,
  skip: 0,
  order: "",
  sortBy: "",
};
export const TYPE_ACTION = {
  CHANGE_SORT: "CHANGE_SORT",
  CHANGE_PAGE: "CHANGE_PAGE",
  CHANGE_QUERY: "CHANGE_QUERY",
};

export const filterProductReducer = (state, action) => {
  switch (action.type) {
    case TYPE_ACTION.CHANGE_SORT:
      const { order, sortBy } = action.payload;
      return {
        ...state,
        order,
        sortBy,
      };

    case TYPE_ACTION.CHANGE_PAGE:
      const { skip } = action.payload;
      return {
        ...state,
        skip,
      };
    case TYPE_ACTION.CHANGE_QUERY:
      return {
        ...state,
        q: action.payload,
      };
    default:
      return state;
  }
};
