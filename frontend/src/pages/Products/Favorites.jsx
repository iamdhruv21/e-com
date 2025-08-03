import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    Heart,
    ShoppingBag,
    ArrowRight,
    Sparkles,
    ShoppingCart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { selectFavoriteProduct } from "@/redux/features/favorites/favoriteSlice.js";
import Product from "./Product";

const Favorites = () => {
    const favorites = useSelector(selectFavoriteProduct);
    const favoriteCount = favorites.length;

    if (favoriteCount === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center p-4">
                <Card className="w-full max-w-md text-center p-8">
                    <CardContent className="space-y-6">
                        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
                            <Heart className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold">No Favorites Yet</h2>
                            <p className="text-muted-foreground">
                                Start adding products to your favorites to see them here.
                            </p>
                        </div>
                        <div className="space-y-3">
                            <Link to="/shop">
                                <Button className="w-full btn-gradient group">
                                    <ShoppingBag className="h-4 w-4 mr-2" />
                                    Discover Products
                                    <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                            <Link to="/">
                                <Button variant="outline" className="w-full">
                                    <Sparkles className="h-4 w-4 mr-2" />
                                    View Featured
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background py-8">
            <div className="container-7xl">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Heart className="h-8 w-8 text-primary fill-primary" />
                        <h1 className="text-3xl font-bold">My Favorites</h1>
                        <Badge variant="secondary" className="ml-2">
                            {favoriteCount} {favoriteCount === 1 ? 'item' : 'items'}
                        </Badge>
                    </div>
                    <p className="text-muted-foreground">
                        Your curated collection of favorite products
                    </p>
                </div>

                {/* Action Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">
                            Showing all {favoriteCount} favorite products
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Link to="/shop">
                            <Button variant="outline" className="group">
                                <ShoppingBag className="h-4 w-4 mr-2" />
                                Add More
                                <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                        <Link to="/cart">
                            <Button className="btn-gradient">
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                View Cart
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {favorites.map((product, index) => (
                        <div
                            key={product._id}
                            className="group transition-all duration-300 hover:scale-[1.02]"
                            style={{
                                animationDelay: `${index * 100}ms`,
                                animation: 'fadeInUp 0.6s ease-out forwards'
                            }}
                        >
                            <Product product={product} />
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-r from-primary/5 to-secondary/10 border-0">
                        <CardContent className="space-y-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                                <Sparkles className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold">Discover More Amazing Products</h3>
                            <p className="text-muted-foreground">
                                Explore our full collection and find more products you&#39;ll love
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Link to="/shop">
                                    <Button className="btn-gradient group">
                                        <ShoppingBag className="h-4 w-4 mr-2" />
                                        Browse All Products
                                        <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                                <Link to="/">
                                    <Button variant="outline">
                                        <Heart className="h-4 w-4 mr-2" />
                                        View Featured
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Custom CSS for animations */}
            <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
};

export default Favorites;