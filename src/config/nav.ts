import { IMenu } from "../types/route.type";

export const MENU = (t: any): Array<IMenu> => [
  {
    name: t("Dashboard"),
    path: "/dashboard",
    icon: "",
  },
  {
    name: t("List product"),
    path: "/product",
    icon: "",
    subs: [
      {
        name: "product all",
        path: "/product/all",
        icon: "",
      },
      {
        name: "category product",
        path: "/product/category",
        icon: "",
      },
      {
        name: "supplier product",
        path: "/product/supplier",
        icon: "",
      },
      {
        name: "bradnd product",
        path: "/product/brand",
        icon: "",
      },
    ],
  },
  {
    name: t("OrderStatus"),
    path: "/order/status",
    icon: "",
  },
  {
    name: t("History"),
    path: "/history",
    icon: "",
  },
  {
    name: t("Report"),
    path: "/report",
    icon: "",
    subs: [
      {
        name: "report product",
        path: "/report/product",
        icon: "",
      },
      {
        name: "report category",
        path: "/report/category",
        icon: "",
      },
      {
        name: "report supplier",
        path: "/report/supplier",
        icon: "",
      },
      {
        name: "report brand",
        path: "/report/brand",
        icon: "",
      },
      {
        name: "report order",
        path: "/report/order",
        icon: "",
      },
      {
        name: "report customer",
        path: "/report/customer",
        icon: "",
      },
      {
        name: "report store order ",
        path: "/report/storeorder",
        icon: "",
      },
    ]
  },
];
