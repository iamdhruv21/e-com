import { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const Modal = ({
                 isOpen,
                 onClose,
                 children,
                 title,
                 description,
                 className,
                 size = "default",
                 showCloseButton = true,
                 closeOnOverlayClick = true
               }) => {
  // Handle ESC key press
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Prevent background scroll
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "max-w-md";
      case "lg":
        return "max-w-2xl";
      case "xl":
        return "max-w-4xl";
      case "full":
        return "max-w-[95vw] max-h-[95vh]";
      default:
        return "max-w-lg";
    }
  };

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={handleOverlayClick}
            aria-hidden="true"
        />

        {/* Modal Content */}
        <Card
            className={cn(
                "relative w-full glass border-border/50 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200",
                getSizeClasses(),
                className
            )}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? "modal-title" : undefined}
            aria-describedby={description ? "modal-description" : undefined}
        >
          {/* Header */}
          {(title || showCloseButton) && (
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="space-y-1">
                  {title && (
                      <CardTitle id="modal-title" className="text-lg font-semibold">
                        {title}
                      </CardTitle>
                  )}
                  {description && (
                      <p id="modal-description" className="text-sm text-muted-foreground">
                        {description}
                      </p>
                  )}
                </div>

                {showCloseButton && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        className="h-8 w-8 p-0 hover:bg-secondary/80 transition-colors"
                        aria-label="Close modal"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                )}
              </CardHeader>
          )}

          {/* Content */}
          <CardContent className={cn(!title && !showCloseButton && "pt-6")}>
            {children}
          </CardContent>
        </Card>
      </div>
  );
};

export default Modal;