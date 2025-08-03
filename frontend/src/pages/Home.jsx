import { Link, useParams } from "react-router-dom";
import { useGetProductsQuery } from "../redux/api/productApiSlice";
import { ArrowRight, Sparkles, ShoppingBag, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Header from "../components/Header";
import Product from "./Products/Product";

const Home = () => {
  const { keyword } = useParams();
  const { data, isLoading, isError } = useGetProductsQuery({ keyword });

  if (isLoading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
          <Loader />
        </div>
    );
  }

  if (isError) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <Message variant="danger">
            {isError?.data?.message || isError.error}
          </Message>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
        {/* Header Component */}
        {!keyword && <Header />}

        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
          <div className="container-7xl relative pt-20 pb-16">
            <div className="text-center space-y-8">
              {/* Hero Badge */}
              <Badge variant="secondary" className="px-4 py-2 text-sm">
                <Sparkles className="h-4 w-4 mr-2" />
                Featured Collection
              </Badge>

              {/* Hero Title */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                  <span className="gradient-text">Special Products</span>
                  <br />
                  <span className="text-muted-foreground text-2xl md:text-3xl lg:text-4xl font-normal">
                  Curated just for you
                </span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Discover our handpicked selection of premium products,
                  featuring the latest trends and exclusive deals.
                </p>
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/shop">
                  <Button size="lg" className="btn-gradient group h-12 px-8 text-base font-medium">
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Explore All Products
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    <span>Trending Now</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    <span>Top Rated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16">
          <div className="container-7xl">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">
                  Featured Products
                </h2>
                <p className="text-muted-foreground">
                  Hand-selected items that customers love most
                </p>
              </div>

              <Link to="/shop">
                <Button variant="outline" className="group">
                  View All Products
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            {/* Products Grid */}
            {data?.products?.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {data.products.slice(0, 8).map((product) => (
                        <div
                            key={product._id}
                            className="group transition-all duration-300 hover:scale-[1.02]"
                        >
                          <Product product={product} />
                        </div>
                    ))}
                  </div>

                  {/* Load More Section */}
                  {data.products.length > 8 && (
                      <div className="text-center mt-12">
                        <Link to="/shop">
                          <Button size="lg" variant="outline" className="group">
                            <span>View {data.products.length - 8} More Products</span>
                            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </Link>
                      </div>
                  )}
                </>
            ) : (
                <Card className="p-12 text-center">
                  <CardContent className="space-y-4">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                      <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">No Products Available</h3>
                    <p className="text-muted-foreground">
                      We&#39;re working on adding new products. Check back soon!
                    </p>
                    <Link to="/shop">
                      <Button className="btn-gradient">
                        Browse Categories
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
            )}
          </div>
        </section>
      </div>
  );
};

export default Home;