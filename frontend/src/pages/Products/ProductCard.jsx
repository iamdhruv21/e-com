import { Link } from "react-router-dom";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/features/cart/cartSlice.js";
import { toast } from "sonner";
import HeartIcon from "./HeartIcon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ProductCard = ({ p }) => {
  const dispatch = useDispatch();

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
    toast.success("Added to cart!", {
      description: `${product.name} has been added to your cart.`,
    });
  };

  const isOutOfStock = p.countInStock === 0;
  const isLowStock = p.countInStock > 0 && p.countInStock <= 5;

  return (
      <Card className="group product-card overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
        {/* Image Section */}
        <div className="relative overflow-hidden">
          <Link to={`/product/${p._id}`}>
            <div className="aspect-square relative bg-secondary/20">
              <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Quick view button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                    size="sm"
                    className="bg-background/90 text-foreground hover:bg-background border shadow-lg"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Quick View
                </Button>
              </div>
            </div>
          </Link>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {p.brand && (
                <Badge variant="secondary" className="bg-background/90 text-foreground font-medium">
                  {p.brand}
                </Badge>
            )}
            {isOutOfStock && (
                <Badge variant="destructive" className="font-medium">
                  Out of Stock
                </Badge>
            )}
            {isLowStock && !isOutOfStock && (
                <Badge variant="outline" className="bg-warning/90 text-warning-foreground border-warning">
                  Only {p.countInStock} left
                </Badge>
            )}
          </div>

          {/* Heart Icon */}
          <div className="absolute top-3 right-3">
            <HeartIcon product={p} />
          </div>
        </div>

        {/* Content Section */}
        <CardContent className="p-4 space-y-3">
          {/* Product Name & Rating */}
          <div className="space-y-2">
            <Link to={`/product/${p._id}`}>
              <h3 className="font-semibold text-foreground leading-tight line-clamp-2 hover:text-primary transition-colors">
                {p.name}
              </h3>
            </Link>

            {p.rating > 0 && (
                <div className="flex items-center gap-1">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`h-3 w-3 ${
                                i < Math.floor(p.rating)
                                    ? "fill-warning text-warning"
                                    : "text-muted-foreground/30"
                            }`}
                        />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                ({p.numReviews || 0})
              </span>
                </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {p.description?.substring(0, 80)}...
          </p>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xl font-bold price-text">
                {p.price?.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                })}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2">
            <Button
                asChild
                variant="outline"
                size="sm"
                className="flex-1 hover:bg-secondary/80"
            >
              <Link to={`/product/${p._id}`}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Link>
            </Button>

            <Button
                size="sm"
                className="btn-gradient px-3"
                onClick={() => addToCartHandler(p, 1)}
                disabled={isOutOfStock}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>

          {/* Stock Status */}
          {!isOutOfStock && (
              <div className="text-xs text-muted-foreground">
                {isLowStock ? (
                    <span className="text-warning">Only {p.countInStock} left in stock</span>
                ) : (
                    <span className="text-success">In Stock ({p.countInStock} available)</span>
                )}
              </div>
          )}
        </CardContent>
      </Card>
  );
};

export default ProductCard;