import { CheckCircle, AlertCircle, Info, XCircle, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const Message = ({
                   variant = "info",
                   children,
                   className,
                   showIcon = true,
                   title
                 }) => {
  const getVariantConfig = () => {
    switch (variant) {
      case "success":
        return {
          icon: CheckCircle,
          className: "border-success/50 bg-success/10 text-success-foreground [&>svg]:text-success",
          title: title || "Success"
        };
      case "error":
      case "danger":
        return {
          icon: XCircle,
          className: "border-destructive/50 bg-destructive/10 text-destructive-foreground [&>svg]:text-destructive",
          title: title || "Error"
        };
      case "warning":
        return {
          icon: AlertTriangle,
          className: "border-warning/50 bg-warning/10 text-warning-foreground [&>svg]:text-warning",
          title: title || "Warning"
        };
      case "info":
      default:
        return {
          icon: Info,
          className: "border-primary/50 bg-primary/10 text-primary-foreground [&>svg]:text-primary",
          title: title || "Information"
        };
    }
  };

  const { icon: Icon, className: variantClassName, title: defaultTitle } = getVariantConfig();

  return (
      <Alert className={cn("glass border shadow-sm", variantClassName, className)}>
        {showIcon && <Icon className="h-4 w-4" />}
        <AlertDescription className="text-sm leading-relaxed">
          {title && (
              <div className="font-semibold mb-1">
                {title}
              </div>
          )}
          {children}
        </AlertDescription>
      </Alert>
  );
};

export default Message;