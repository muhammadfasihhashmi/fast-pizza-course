export type Pizza = {
  id: number;
  name: string;
  unitPrice: number;
  imageUrl: string;
  ingredients: string[];
  soldOut: boolean;
};

export type MenuSuccessResponse = {
  status: "success";
  data: Pizza[];
};
export type MenuFailResponse = {
  status: "fail";
  message: string;
};

export type MenuResponse = MenuSuccessResponse | MenuFailResponse;
