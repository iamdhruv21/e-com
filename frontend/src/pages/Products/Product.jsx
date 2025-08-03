import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";

const Product = ({ product }) => {
    return (
        <Card className="group product-card overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 w-full max-w-md mx-auto">
            {/* Image Section */}
            <div className="relative overflow-hidden">
                <Link to={`/product/${product._id}`}>
                    <div className="aspect-square relative bg-secondary/20">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                        />

                        {/* Overlay on hover */}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Quick view button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-background/90 text-foreground hover:bg-background border shadow-lg rounded-lg px-4 py-2 flex items-center gap-2 font-medium">
                                <Eye className="h-4 w-4" />
                                View Product
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Heart Icon */}
                <HeartIcon product={product} />
            </div>

            {/* Content Section */}
            <CardContent className="p-4">
                <Link to={`/product/${product._id}`}>
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                                {product.name}
                            </h3>
                        </div>

                        <Badge
                            variant="secondary"
                            className="bg-primary/10 text-primary border-primary/20 font-bold shrink-0"
                        >
                            ${product.price}
                        </Badge>
                    </div>
                </Link>
            </CardContent>
        </Card>
    );
};

export default Product;