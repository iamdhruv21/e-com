import { useGetTopProductsQuery } from "../redux/api/productApiSlice";
import { Star, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Loader from "./Loader";
import SmallProduct from "../pages/Products/SmallProduct";
import ProductCarousel from "../pages/Products/ProductCarousel";

const Header = () => {
  const { data, isLoading, error } = useGetTopProductsQuery();

  if (isLoading) {
    return (
        <div className="min-h-[400px] flex items-center justify-center">
          <Loader />
        </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-[400px] flex items-center justify-center">
          <Card className="glass border-destructive/50 shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-destructive mb-2">
                Unable to Load Products
              </h3>
              <p className="text-muted-foreground">
                We&#39;re having trouble loading the featured products. Please try again later.
              </p>
            </CardContent>
          </Card>
        </div>
    );
  }

  return (
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge variant="secondary" className="px-4 py-2">
              <Star className="h-4 w-4 mr-2 text-warning" />
              Featured Products
            </Badge>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text">
            Discover Amazing Deals
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked selection of top-rated products and exclusive offers
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Featured Products Sidebar - Hidden on mobile and tablet */}
          <div className="hidden xl:block lg:col-span-2"></div>
          {/*<div className="hidden xl:block lg:col-span-4">*/}
          {/*  <Card className="glass border-border/50 shadow-xl sticky top-8">*/}
          {/*    <CardHeader>*/}
          {/*      <CardTitle className="flex items-center gap-2">*/}
          {/*        <TrendingUp className="h-5 w-5 text-primary" />*/}
          {/*        Top Rated Products*/}
          {/*      </CardTitle>*/}
          {/*    </CardHeader>*/}
          {/*    <CardContent>*/}
          {/*      <div className="space-y-4">*/}
          {/*        {data?.slice(0, 4).map((product, index) => (*/}
          {/*            <div*/}
          {/*                key={product._id}*/}
          {/*                className="relative"*/}
          {/*            >*/}
          {/*              <SmallProduct product={product} />*/}
          {/*              {index === 0 && (*/}
          {/*                  <Badge*/}
          {/*                      className="absolute -top-2 -right-2 bg-gradient-to-r from-warning to-warning/80"*/}
          {/*                  >*/}
          {/*                    #1 Best Seller*/}
          {/*                  </Badge>*/}
          {/*              )}*/}
          {/*            </div>*/}
          {/*        ))}*/}
          {/*      </div>*/}
          {/*    </CardContent>*/}
          {/*  </Card>*/}
          {/*</div>*/}

          {/* Main Carousel */}
          <div className="xl:col-span-8 lg:col-span-12">
            <div className="space-y-6">
              {/* Carousel Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Featured Collection</h2>
                  <p className="text-muted-foreground">
                    Discover our most popular and highly-rated products
                  </p>
                </div>
                <Badge variant="outline" className="hidden sm:flex">
                  {data?.length} Products
                </Badge>
              </div>

              {/* Product Carousel */}
              <div className="relative">
                <ProductCarousel />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Featured Products Grid */}
        <div className="xl:hidden">
          <Card className="glass border-border/50 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-warning" />
                Top Rated Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data?.slice(0, 4).map((product) => (
                    <SmallProduct key={product._id} product={product} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics Section */}
        {/*<div className="grid grid-cols-2 md:grid-cols-4 gap-4">*/}
        {/*  <Card className="glass border-border/30 text-center">*/}
        {/*    <CardContent className="p-6">*/}
        {/*      <div className="text-2xl font-bold text-primary mb-1">*/}
        {/*        {data?.length || 0}*/}
        {/*      </div>*/}
        {/*      <div className="text-sm text-muted-foreground">*/}
        {/*        Featured Products*/}
        {/*      </div>*/}
        {/*    </CardContent>*/}
        {/*  </Card>*/}

        {/*  <Card className="glass border-border/30 text-center">*/}
        {/*    <CardContent className="p-6">*/}
        {/*      <div className="text-2xl font-bold text-success mb-1">*/}
        {/*        4.8*/}
        {/*      </div>*/}
        {/*      <div className="text-sm text-muted-foreground">*/}
        {/*        Average Rating*/}
        {/*      </div>*/}
        {/*    </CardContent>*/}
        {/*  </Card>*/}

        {/*  <Card className="glass border-border/30 text-center">*/}
        {/*    <CardContent className="p-6">*/}
        {/*      <div className="text-2xl font-bold text-warning mb-1">*/}
        {/*        24/7*/}
        {/*      </div>*/}
        {/*      <div className="text-sm text-muted-foreground">*/}
        {/*        Customer Support*/}
        {/*      </div>*/}
        {/*    </CardContent>*/}
        {/*  </Card>*/}

        {/*  <Card className="glass border-border/30 text-center">*/}
        {/*    <CardContent className="p-6">*/}
        {/*      <div className="text-2xl font-bold text-blue-500 mb-1">*/}
        {/*        Free*/}
        {/*      </div>*/}
        {/*      <div className="text-sm text-muted-foreground">*/}
        {/*        Shipping Over $50*/}
        {/*      </div>*/}
        {/*    </CardContent>*/}
        {/*  </Card>*/}
        {/*</div>*/}
      </div>
  );
};

export default Header;