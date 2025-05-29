import { ICategory } from "../product/product";

export interface IGetallProductItem {
  pro_id: number;
  pro_name: string;
  pro_detail: string;
  pro_qty: number;
  pro_image: string;
  cate_id: number;
  gen_id: number;
  pro_price: number;
  category: ICategory;
}