import { useGetTopProductsQuery } from "@/redux/api/productApiSlice.js";
import Message from "@/components/Message";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  ShoppingCart,
  Star,
  Store,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Custom Arrow Components
const CustomPrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-background/90 hover:bg-background border border-border rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
        aria-label="Previous slide"
    >
      <ChevronLeft className="h-5 w-5" />
    </button>
);

const CustomNextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-background/90 hover:bg-background border border-border rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
        aria-label="Next slide"
    >
      <ChevronRight className="h-5 w-5" />
    </button>
);

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    dotsClass: "slick-dots custom-dots",
    customPaging: () => (
        <div className="w-3 h-3 bg-muted-foreground/30 rounded-full hover:bg-primary transition-colors duration-200" />
    ),
  };

  if (isLoading) {
    return (
        <div className="w-full">
          <Card className="overflow-hidden">
            <div className="aspect-[16/9] lg:aspect-[21/9] bg-secondary/20 animate-pulse" />
          </Card>
        </div>
    );
  }

  if (error) {
    return (
        <div className="w-full">
          <Message variant="danger">
            {error?.data?.message || error.error}
          </Message>
        </div>
    );
  }

  return (
      <div className="w-full mb-8">
        <Card className="overflow-hidden shadow-xl border-border/50">
          <div className="relative">
            <Slider {...settings} className="hero-carousel">
              {products?.map((product) => (
                  <div key={product._id} className="relative">
                    <div className="relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                      </div>

                      {/* Content Overlay */}
                      <div className="relative z-10 h-full flex items-center">
                        <div className="container-7xl">
                          <div className="grid lg:grid-cols-2 gap-8 items-center">
                            {/* Product Info */}
                            <div className="text-white space-y-6 p-6 lg:p-8">
                              <div className="space-y-3">
                                <Badge variant="secondary" className="bg-primary text-primary-foreground">
                                  Featured Product
                                </Badge>
                                <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
                                  {product.name}
                                </h1>
                                <p className="text-lg text-white/90 leading-relaxed max-w-lg">
                                  {product.description?.substring(0, 150)}...
                                </p>
                              </div>

                              <div className="flex items-center gap-6">
                                <div className="text-4xl font-bold text-success">
                                  ${product.price}
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${
                                                i < Math.floor(product.rating)
                                                    ? "fill-warning text-warning"
                                                    : "text-white/30"
                                            }`}
                                        />
                                    ))}
                                  </div>
                                  <span className="text-white/80">
                                ({product.numReviews} reviews)
                              </span>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-4">
                                <Button asChild size="lg" className="btn-gradient text-lg px-8">
                                  <Link to={`/product/${product._id}`}>
                                    <Eye className="h-5 w-5 mr-2" />
                                    View Product
                                  </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="bg-background/20 border-white/30 text-white hover:bg-white hover:text-black">
                                  <Link to="/shop">
                                    <ShoppingCart className="h-5 w-5 mr-2" />
                                    Shop Now
                                  </Link>
                                </Button>
                              </div>

                              <Separator className="my-6 bg-white/20" />

                              {/* Product Details */}
                              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                <div className="flex items-center gap-2 text-white/80">
                                  <Store className="h-4 w-4 text-primary" />
                                  <span>{product.brand}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/80">
                                  <Clock className="h-4 w-4 text-primary" />
                                  <span>{moment(product.createdAt).fromNow()}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/80">
                                  <Package className="h-4 w-4 text-primary" />
                                  <span>
                                {product.countInStock > 0
                                    ? `${product.countInStock} in stock`
                                    : "Out of stock"
                                }
                              </span>
                                </div>
                              </div>
                            </div>

                            {/* Product Image Card - Hidden on mobile */}
                            <div className="hidden lg:block p-6">
                              <Card className="glass overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <div className="aspect-square relative">
                                  <img
                                      src={product.image}
                                      alt={product.name}
                                      className="w-full h-full object-cover"
                                  />
                                  {product.countInStock <= 5 && product.countInStock > 0 && (
                                      <Badge
                                          variant="destructive"
                                          className="absolute top-4 left-4"
                                      >
                                        Only {product.countInStock} left!
                                      </Badge>
                                  )}
                                </div>
                              </Card>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
              ))}
            </Slider>
          </div>
        </Card>

        <style jsx>{`
        .hero-carousel .slick-dots {
          bottom: 20px;
        }
        
        .hero-carousel .slick-dots li {
          margin: 0 4px;
        }
        
        .hero-carousel .slick-dots li div {
          opacity: 0.6;
        }
        
        .hero-carousel .slick-dots li.slick-active div {
          opacity: 1;
          background-color: hsl(var(--primary));
          transform: scale(1.2);
        }
        
        .hero-carousel .slick-prev,
        .hero-carousel .slick-next {
          display: none !important;
        }
        
        @media (min-width: 768px) {
          .hero-carousel .slick-prev,
          .hero-carousel .slick-next {
            display: block !important;
          }
        }
      `}</style>
      </div>
  );
};

export default ProductCarousel;