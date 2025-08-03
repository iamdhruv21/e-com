import { Check, User, Truck, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ProgressSteps = ({ step1, step2, step3 }) => {
    const steps = [
        {
            id: 1,
            name: "Login",
            description: "Sign in to your account",
            icon: User,
            completed: step1,
            active: !step1
        },
        {
            id: 2,
            name: "Shipping",
            description: "Enter delivery details",
            icon: Truck,
            completed: step2,
            active: step1 && !step2
        },
        {
            id: 3,
            name: "Summary",
            description: "Review your order",
            icon: FileText,
            completed: step3,
            active: step1 && step2 && !step3
        }
    ];

    return (
        <div className="w-full max-w-4xl mx-auto">
            <Card className="glass border-border/50 shadow-lg">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between relative">
                        {/* Progress Line */}
                        <div className="absolute top-6 left-0 right-0 h-0.5 bg-border -z-10">
                            <div
                                className="h-full bg-gradient-to-r from-success to-success/80 transition-all duration-500 ease-in-out"
                                style={{
                                    width: step3 ? '100%' : step2 ? '50%' : step1 ? '25%' : '0%'
                                }}
                            />
                        </div>

                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isLast = index === steps.length - 1;

                            return (
                                <div key={step.id} className="flex flex-col items-center relative">
                                    {/* Step Circle */}
                                    <div
                                        className={cn(
                                            "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2 shadow-sm",
                                            step.completed
                                                ? "bg-success border-success text-success-foreground shadow-success/20"
                                                : step.active
                                                    ? "bg-primary border-primary text-primary-foreground shadow-primary/20 animate-pulse"
                                                    : "bg-muted border-border text-muted-foreground"
                                        )}
                                    >
                                        {step.completed ? (
                                            <Check className="h-5 w-5" />
                                        ) : (
                                            <Icon className="h-5 w-5" />
                                        )}
                                    </div>

                                    {/* Step Content */}
                                    <div className="mt-3 text-center min-w-[120px]">
                                        <div className="flex items-center justify-center gap-2 mb-1">
                                            <h3
                                                className={cn(
                                                    "text-sm font-semibold transition-colors",
                                                    step.completed
                                                        ? "text-success"
                                                        : step.active
                                                            ? "text-primary"
                                                            : "text-muted-foreground"
                                                )}
                                            >
                                                {step.name}
                                            </h3>
                                            {step.completed && (
                                                <Badge variant="secondary" className="text-xs px-2 py-0.5">
                                                    Complete
                                                </Badge>
                                            )}
                                            {step.active && (
                                                <Badge variant="default" className="text-xs px-2 py-0.5">
                                                    Current
                                                </Badge>
                                            )}
                                        </div>
                                        <p
                                            className={cn(
                                                "text-xs transition-colors",
                                                step.completed || step.active
                                                    ? "text-foreground"
                                                    : "text-muted-foreground"
                                            )}
                                        >
                                            {step.description}
                                        </p>
                                    </div>

                                    {/* Step Number Badge */}
                                    <div
                                        className={cn(
                                            "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300",
                                            step.completed
                                                ? "bg-success text-success-foreground"
                                                : step.active
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-muted text-muted-foreground"
                                        )}
                                    >
                                        {step.id}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Progress Text */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            Step {step3 ? 3 : step2 ? 2 : step1 ? 1 : 0} of 3 completed
                        </p>
                        <div className="w-full bg-border rounded-full h-2 mt-2">
                            <div
                                className="bg-gradient-to-r from-success to-success/80 h-2 rounded-full transition-all duration-500 ease-in-out"
                                style={{
                                    width: `${step3 ? 100 : step2 ? 66.67 : step1 ? 33.33 : 0}%`
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ProgressSteps;