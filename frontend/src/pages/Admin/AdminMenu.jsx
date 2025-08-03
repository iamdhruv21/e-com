import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    X,
    Menu,
    LayoutDashboard,
    FolderPlus,
    Package,
    Boxes,
    Users,
    ClipboardList,
    Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const AdminMenu = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const menuItems = [
        {
            title: "Dashboard",
            href: "/admin/dashboard",
            icon: LayoutDashboard,
            description: "Overview & Analytics"
        },
        {
            title: "Create Category",
            href: "/admin/categorylist",
            icon: FolderPlus,
            description: "Manage Categories"
        },
        {
            title: "Create Product",
            href: "/admin/productlist",
            icon: Package,
            description: "Add New Products"
        },
        {
            title: "All Products",
            href: "/admin/allproductslist",
            icon: Boxes,
            description: "Product Management"
        },
        {
            title: "Manage Users",
            href: "/admin/userlist",
            icon: Users,
            description: "User Administration"
        },
        {
            title: "Manage Orders",
            href: "/admin/orderlist",
            icon: ClipboardList,
            description: "Order Processing"
        }
    ];

    return (
        <>
            {/* Toggle Button */}
            <Button
                onClick={toggleMenu}
                variant="outline"
                size="sm"
                className={cn(
                    "fixed z-50 glass border-border/50 shadow-lg transition-all duration-300 hover:shadow-xl",
                    isMenuOpen
                        ? "top-4 right-4 bg-background/95"
                        : "top-6 right-6 bg-background/80"
                )}
            >
                {isMenuOpen ? (
                    <X className="h-4 w-4" />
                ) : (
                    <Menu className="h-4 w-4" />
                )}
            </Button>

            {/* Backdrop */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
                    onClick={toggleMenu}
                />
            )}

            {/* Admin Menu Panel */}
            <div className={cn(
                "fixed top-4 right-4 z-40 transition-all duration-300 ease-in-out transform",
                isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0 pointer-events-none"
            )}>
                <Card className="w-80 glass border-border/50 shadow-2xl">
                    <CardContent className="p-0">
                        {/* Header */}
                        <div className="p-4 border-b border-border/50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Settings className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Admin Panel</h3>
                                        <p className="text-xs text-muted-foreground">Management Tools</p>
                                    </div>
                                </div>
                                <Badge variant="secondary" className="text-xs">
                                    Admin
                                </Badge>
                            </div>
                        </div>

                        {/* Menu Items */}
                        <div className="p-2">
                            <nav className="space-y-1">
                                {menuItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <NavLink
                                            key={item.href}
                                            to={item.href}
                                            onClick={toggleMenu}
                                            className={({ isActive }) =>
                                                cn(
                                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                                                    "hover:bg-secondary/80 hover:shadow-sm",
                                                    isActive
                                                        ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                                                        : "text-foreground hover:text-foreground"
                                                )
                                            }
                                        >
                                            {({ isActive }) => (
                                                <>
                                                    <div className={cn(
                                                        "w-8 h-8 rounded-md flex items-center justify-center transition-colors",
                                                        isActive
                                                            ? "bg-primary/20 text-primary"
                                                            : "bg-muted text-muted-foreground group-hover:bg-secondary group-hover:text-foreground"
                                                    )}>
                                                        <Icon className="h-4 w-4" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="font-medium text-sm">{item.title}</div>
                                                        <div className="text-xs text-muted-foreground">
                                                            {item.description}
                                                        </div>
                                                    </div>
                                                    {isActive && (
                                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                                    )}
                                                </>
                                            )}
                                        </NavLink>
                                    );
                                })}
                            </nav>

                            <Separator className="my-3" />

                            {/* Quick Stats */}
                            <div className="px-3 py-2">
                                <h4 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                                    Quick Access
                                </h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="text-center p-2 rounded-lg bg-muted/50">
                                        <div className="text-sm font-semibold">24</div>
                                        <div className="text-xs text-muted-foreground">Products</div>
                                    </div>
                                    <div className="text-center p-2 rounded-lg bg-muted/50">
                                        <div className="text-sm font-semibold">12</div>
                                        <div className="text-xs text-muted-foreground">Orders</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
};

export default AdminMenu;