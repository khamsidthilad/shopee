import { useNavigate } from "react-router-dom";
// import CarouselComponent from "./component/Carousel";
import { Card, Select, Skeleton } from "antd";
import { useEffect, useState } from "react";
import product from "../../../api/product";
import { IProductItem } from "../../../types/admin/product/product";
import { LeftOutlined, RightOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import Footer from "../Footer.";
import { HmacSHA1 } from "crypto-js";


const ProductClientPage: React.FC = () => {
  const navigate = useNavigate();
  const { Meta } = Card;
  const [products, setProduct] = useState<IProductItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const res = await product.getProduct();
      setProduct(res.data);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  const BASE_URL = "http://localhost:3003";

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const productImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfsKcLtcDvagrqCxPXwH7LG9Nddg1K83l6tQ&s",
    "https://cdn.thewirecutter.com/wp-content/media/2024/11/runningshoes-2048px-09522.jpg?auto=webp&quality=75&width=1024",
    "https://www.jiomart.com/images/product/original/rvl9cvytva/bruton-trendy-sports-shoes-for-men-blue-product-images-rvl9cvytva-0-202209021254.jpg?im=Resize=(1000,1000)",
    "https://cdn.mart.ps/255014-thickbox_default/adidas-men-s-xplr-path-shoes-black-%D8%AD%D8%B0%D8%A7%D8%A1-%D8%A7%D8%AF%D9%8A%D8%AF%D8%A7%D8%B3-%D8%A7%D9%83%D8%B3-%D8%A8%D9%84%D9%88%D8%B1-%D8%A8%D8%A7%D8%AB-%D9%84%D9%84%D8%B1%D8%AC%D8%A7%D9%84-%D9%84%D9%88%D9%86-%D8%A3%D8%B3%D9%88%D8%AF-%D9%88%D9%86%D8%B9%D9%84-%D8%A7%D8%A8%D9%8A%D8%B6.jpg"
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % productImages.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, productImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % productImages.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + productImages.length) % productImages.length);
    setIsAutoPlaying(false);
  };

  return (
    <div className="bg-gray-200 min-h-screen">
      <div className="relative h-96 md:h-[500px]  overflow-hidden shadow-2xl">

        {/* Carousel Background */}
        <div className="absolute inset-0">
          <div
            className="flex h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {productImages.map((image, index) => (
              <div key={index} className="w-full h-full flex-shrink-0 relative">
                <img
                  src={image}
                  alt={`Product ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Red overlay to match the design */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/85 via-red-600/90 to-red-700/85"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-4 border-white/20"></div>
          <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-4 border-white/20"></div>
          <div className="absolute top-10 left-20 w-24 h-24 rounded-full bg-white/10"></div>
          <div className="absolute bottom-16 right-24 w-32 h-32 rounded-full bg-white/5"></div>
          <div className="absolute top-20 right-1/3 w-16 h-16 rounded-full bg-white/15"></div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <LeftOutlined className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <RightOutlined className="w-6 h-6 text-white" />
        </button>

        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center px-8 max-w-4xl">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <p className="text-white/90 text-lg md:text-xl font-medium tracking-wider mb-4 animate-pulse">
                SUMMER HEAT FOR LESS
              </p>
              <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight mb-2">
                UP TO 50% OFF
              </h1>
              <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
                SELECT STYLES
              </h2>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {productImages.map((_, index) => (
            <button
              key={index}
              onClick={() => { setCurrentSlide(index); setIsAutoPlaying(false); }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
                  ? 'bg-white w-8'
                  : 'bg-white/50 hover:bg-white/70'
                }`}
            />
          ))}
        </div>
      </div>

      <div className="bg-gray-50 py-12 px-8 rounded-b-3xl -mt-8 pt-16">
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Explore The Hottest Styles For Less
          </h3>
          <p className="text-gray-600 text-lg mb-8">
            Shop up to 50% off now
          </p>
          <button onClick={() => navigate("/product")} className="bg-gray-800 hover:bg-black text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            Shop Now
          </button>
        </div>
      </div>



      {/* Products grid */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              active
              avatar
              paragraph={{ rows: 3 }}
              className="w-full"
            />
          ))
          : products.map((product) => (
            <div key={product.pro_id} className="flex justify-center">
              <Card
                hoverable
                style={{ width: "100%" }}
                cover={
                  <img
                    crossOrigin="anonymous"
                    onClick={() => navigate(`/products/${product.pro_id}`)}
                    src={
                      product.pro_image
                        ? `${BASE_URL}${product.pro_image}`
                        : "/src/assets/shoes.jpeg"
                    }
                    alt={product.pro_name}
                    className="w-full h-48 object-cover cursor-pointer"
                  />
                }
              >
                <Meta
                  title={<p className="truncate">{product.pro_name}</p>}
                  description={
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <p className="truncate">{product.pro_detail}</p>
                        <p className="text-green-600 font-semibold">
                          {new Intl.NumberFormat("de-DE", {
                            style: "currency",
                            currency: "LAK",
                          }).format(product.pro_price)}
                        </p>

                      </div>
                      <div className="flex justify-end">
                        <div
                          className="bg-gray-300 rounded-md flex items-center gap-2 py-1 px-3 cursor-pointer hover:bg-gray-400 transition"
                          onClick={() => {
                            const cart = JSON.parse(
                              localStorage.getItem("cart") || "[]"
                            );

                            const isAlreadyInCart = cart.some(
                              (item: IProductItem) =>
                                item.pro_id === product.pro_id
                            );

                            if (!isAlreadyInCart) {
                              cart.push(product);
                              localStorage.setItem(
                                "cart",
                                JSON.stringify(cart)
                              );
                            }

                            navigate("/cart");
                          }}

                        >
                          <ShoppingCartOutlined />
                          <span>Add to cart</span>
                        </div>
                      </div>
                    </div>
                  }
                />
              </Card>
            </div>
          ))}
      </div>
      <Footer />
    </div>
  );
};

export default ProductClientPage;
