import { Loader2, ShoppingBag } from "lucide-react";

const Loader = ({
                  size = "default",
                  text = "Loading...",
                  variant = "spinner"
                }) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    default: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-16 w-16"
  };

  const textSizeClasses = {
    sm: "text-sm",
    default: "text-base",
    lg: "text-lg",
    xl: "text-xl"
  };

  if (variant === "page") {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center">
          <div className="text-center space-y-6">
            <div className="relative">
              {/* Outer ring */}
              <div className="w-20 h-20 border-4 border-border rounded-full animate-pulse"></div>
              {/* Inner spinning element */}
              <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-primary border-r-primary rounded-full animate-spin"></div>
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <ShoppingBag className="h-8 w-8 text-primary animate-pulse" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Loading your experience</h3>
              <p className="text-muted-foreground">Please wait while we prepare everything for you</p>
            </div>
          </div>
        </div>
    );
  }

  if (variant === "dots") {
    return (
        <div className="flex items-center justify-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          </div>
          {text && (
              <span className={`ml-3 text-muted-foreground ${textSizeClasses[size]}`}>
            {text}
          </span>
          )}
        </div>
    );
  }

  if (variant === "pulse") {
    return (
        <div className="flex items-center justify-center space-x-3">
          <div className={`${sizeClasses[size]} bg-primary rounded-full animate-pulse`}></div>
          {text && (
              <span className={`text-muted-foreground ${textSizeClasses[size]}`}>
            {text}
          </span>
          )}
        </div>
    );
  }

  // Default spinner variant
  return (
      <div className="flex items-center justify-center space-x-3">
        <Loader2 className={`${sizeClasses[size]} animate-spin text-primary`} />
        {text && (
            <span className={`text-muted-foreground ${textSizeClasses[size]}`}>
          {text}
        </span>
        )}
      </div>
  );
};

export default Loader;