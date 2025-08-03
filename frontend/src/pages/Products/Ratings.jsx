import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

const Ratings = ({
                     value = 0,
                     text,
                     color = "warning",
                     size = "default",
                     showText = true,
                     className
                 }) => {
    const fullStars = Math.floor(value);
    const hasHalfStar = value - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const sizeClasses = {
        sm: "h-3 w-3",
        default: "h-4 w-4",
        lg: "h-5 w-5",
        xl: "h-6 w-6"
    };

    const textSizeClasses = {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
        xl: "text-lg"
    };

    const getColorClasses = () => {
        switch (color) {
            case "warning":
                return "text-warning fill-warning";
            case "yellow":
                return "text-yellow-500 fill-yellow-500";
            case "orange":
                return "text-orange-500 fill-orange-500";
            case "primary":
                return "text-primary fill-primary";
            default:
                return "text-warning fill-warning";
        }
    };

    const renderStar = (type, index) => {
        const starClasses = cn(
            sizeClasses[size],
            type === "empty" ? "text-muted-foreground" : getColorClasses(),
            "transition-colors"
        );

        if (type === "half") {
            return (
                <div key={`half-${index}`} className="relative">
                    <Star className={cn(sizeClasses[size], "text-muted-foreground")} />
                    <div className="absolute inset-0 overflow-hidden w-1/2">
                        <StarHalf className={starClasses} />
                    </div>
                </div>
            );
        }

        return (
            <Star
                key={`${type}-${index}`}
                className={starClasses}
                fill={type === "empty" ? "none" : "currentColor"}
            />
        );
    };

    return (
        <div className={cn("flex items-center gap-1", className)}>
            {/* Star Rating */}
            <div className="flex items-center gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
                {/* Full Stars */}
                {[...Array(fullStars)].map((_, index) =>
                    renderStar("full", index)
                )}

                {/* Half Star */}
                {hasHalfStar && renderStar("half", 0)}

                {/* Empty Stars */}
                {[...Array(emptyStars)].map((_, index) =>
                    renderStar("empty", index)
                )}
            </div>

            {/* Rating Text */}
            {showText && text && (
                <span className={cn(
                    "text-muted-foreground font-medium ml-2",
                    textSizeClasses[size]
                )}>
          {text}
        </span>
            )}

            {/* Numeric Rating */}
            {showText && !text && (
                <span className={cn(
                    "text-muted-foreground font-medium ml-2",
                    textSizeClasses[size]
                )}>
          ({value.toFixed(1)})
        </span>
            )}
        </div>
    );
};

export default Ratings;