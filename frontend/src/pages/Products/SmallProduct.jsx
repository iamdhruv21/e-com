import { Link } from "react-router-dom";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";
import { cn } from "@/lib/utils";

const SmallProduct = ({ product, className, variant = "default" }) => {
    const isCompact = variant === "compact";

    return (
        <Card className={cn(
            "group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 glass border-border/50",
            isCompact ? "w-full" : "w-80",
            className
        )}>
            <div className="relative overflow-hidden">
                {/* Product Image */}
                <Link to={`/product/${product._id}`} className="block">
                    <div className={cn(
                        "relative overflow-hidden bg-muted/30",
                        isCompact ? "aspect-square" : "aspect-[4/3]"
                    )}>
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                        />

                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                        {/* Quick View Button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Button size="sm" className="btn-gradient shadow-lg">
                                <Eye className="h-4 w-4 mr-2" />
                                Quick View
                            </Button>
                        </div>
                    </div>
                </Link>

                {/* Wishlist Button */}
                <div className="absolute top-3 right-3 z-10">
                    <HeartIcon product={product} />
                </div>

                {/* Sale Badge */}
                {product.salePrice && (
                    <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
                        Sale
                    </Badge>
                )}

                {/* Stock Badge */}
                {product.countInStock < 5 && product.countInStock > 0 && (
                    <Badge variant="outline" className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-sm">
                        Only {product.countInStock} left
                    </Badge>
                )}
            </div>

            <CardContent className={cn("p-4 space-y-3", isCompact && "p-3 space-y-2")}>
                {/* Product Info */}
                <div className="space-y-2">
                    <Link to={`/product/${product._id}`} className="block">
                        <h3 className={cn(
                            "font-semibold text-foreground hover:text-primary transition-colors line-clamp-2",
                            isCompact ? "text-sm" : "text-base"
                        )}>
                            {product.name}
                        </h3>
                    </Link>

                    {/* Brand */}
                    {product.brand && !isCompact && (
                        <p className="text-xs text-muted-foreground font-medium">
                            {product.brand}
                        </p>
                    )}

                    {/* Rating */}
                    {product.rating && (
                        <Ratings
                            value={product.rating}
                            text={isCompact ? null : `${product.numReviews || 0} reviews`}
                            size={isCompact ? "sm" : "default"}
                        />
                    )}
                </div>

                {/* Price Section */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {product.salePrice ? (
                            <>
                                <span className="text-lg font-bold price-text">
                                  ${product.salePrice}
                                </span>
                                <span className="text-sm text-muted-foreground line-through">
                                  ${product.price}
                                </span>
                            </>
                        ) : (
                            <span className={cn(
                                "font-bold price-text",
                                isCompact ? "text-base" : "text-lg"
                            )}>
                              ${product.price}
                            </span>
                        )}
                    </div>

                    {/* Stock Status */}
                    {product.countInStock === 0 ? (
                        <Badge variant="destructive" className="text-xs">
                            Out of Stock
                        </Badge>
                    ) : (
                        <Badge variant="secondary" className="text-xs">
                            In Stock
                        </Badge>
                    )}
                </div>

                {/* Action Button */}
                {!isCompact && (
                    <div className="pt-2">
                        {product.countInStock > 0 ? (
                            <Button
                                size="sm"
                                className="w-full btn-gradient group/btn"
                                asChild
                            >
                                <Link to={`/product/${product._id}`}>
                                    <ShoppingCart className="h-4 w-4 mr-2 transition-transform group-hover/btn:scale-110" />
                                    View Product
                                </Link>
                            </Button>
                        ) : (
                            <Button size="sm" variant="outline" className="w-full" disabled>
                                Out of Stock
                            </Button>
                        )}
                    </div>
                )}

                {/* Compact Action */}
                {isCompact && (
                    <Button
                        size="sm"
                        variant="ghost"
                        className="w-full text-primary hover:text-primary hover:bg-primary/10"
                        asChild
                    >
                        <Link to={`/product/${product._id}`}>
                            View Details
                        </Link>
                    </Button>
                )}
            </CardContent>
        </Card>
    );
};

export default SmallProduct;