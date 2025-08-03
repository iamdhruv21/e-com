import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  Home,
  Store,
  ShoppingCart,
  Heart,
  LogIn,
  UserPlus,
  User,
  ChevronDown,
  LayoutDashboard,
  Package,
  FolderOpen,
  ClipboardList,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLogoutMutation } from "@/redux/api/usersApiSlice.js";
import { logout } from "@/redux/features/auth/authSlice.js";
import { toast } from "sonner";
import FavoritesCount from "../Products/FavoritesCount";

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const location = useLocation();

  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
      toast.success("Logged out successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to logout. Please try again.");
    }
  };

  const cartItemsCount = cartItems.reduce((a, c) => a + c.qty, 0);

  const navigationItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/shop", icon: Store, label: "Shop" },
    {
      to: "/cart",
      icon: ShoppingCart,
      label: "Cart",
      badge: cartItemsCount > 0 ? cartItemsCount : null
    },
    // { to: "/favorite", icon: Heart, label: "Favorites" },
  ];

  const adminItems = [
    { to: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/productlist", icon: Package, label: "Products" },
    { to: "/admin/categorylist", icon: FolderOpen, label: "Categories" },
    { to: "/admin/orderlist", icon: ClipboardList, label: "Orders" },
    { to: "/admin/userlist", icon: Users, label: "Users" },
  ];

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const NavItem = ({ to, icon: Icon, label, badge }) => (
      <Link to={to}>
        <Button
            variant={isActiveRoute(to) ? "secondary" : "ghost"}
            className={`w-full justify-start group relative transition-all duration-200 ${
                isExpanded ? "px-3" : "px-2"
            } ${isActiveRoute(to) ? "bg-primary/10 text-primary hover:bg-primary/15" : ""}`}
            size="sm"
        >
          <div className="flex items-center gap-3 w-full">
            <Icon className={`h-5 w-5 ${isActiveRoute(to) ? "text-primary" : ""} transition-colors`} />
            <span className={`transition-opacity duration-200 ${
                isExpanded ? "opacity-100" : "opacity-0 hidden"
            }`}>
            {label}
          </span>
            {badge && (
                <Badge
                    variant="destructive"
                    className={`ml-auto h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs ${
                        isExpanded ? "" : "absolute -top-1 -right-1"
                    }`}
                >
                  {badge}
                </Badge>
            )}
          </div>
        </Button>
      </Link>
  );

  return (
      <>
        {/* Mobile Menu Button */}
        <Button
            variant="outline"
            size="sm"
            className="fixed top-4 left-4 z-50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>

        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
            <div
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
            />
        )}

        {/* Sidebar */}
        <div
            className={`fixed left-0 top-0 h-full bg-card border-r border-border z-50 transition-all duration-300 ease-in-out px-2 ${
                isExpanded ? "w-64" : "w-20"
            } ${
                isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            }`}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
          <div className="flex flex-col h-full">
            {/* Logo/Brand Section */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                  <Store className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className={`font-bold text-lg gradient-text transition-opacity duration-200 ${
                    isExpanded ? "opacity-100" : "opacity-0 hidden"
                }`}>
                EStore
              </span>
              </div>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 p-3 space-y-2">
              <div className="space-y-1">
                {navigationItems.map((item) => (
                    <NavItem key={item.to} {...item} />
                ))}
              </div>

              {/* Favorites with Count */}
              <div className="relative">
                <Link to="/favorite">
                  <Button
                      variant={isActiveRoute("/favorite") ? "secondary" : "ghost"}
                      className={`w-full justify-start group relative transition-all duration-200 ${
                          isExpanded ? "px-3" : "px-2"
                      } ${isActiveRoute("/favorite") ? "bg-primary/10 text-primary hover:bg-primary/15" : ""}`}
                      size="sm"
                  >
                    <div className="flex items-center gap-3 w-full">
                      <Heart className={`h-5 w-5 ${isActiveRoute("/favorite") ? "text-primary" : ""} transition-colors`} />
                      <span className={`transition-opacity duration-200 ${
                          isExpanded ? "opacity-100" : "opacity-0 hidden"
                      }`}>
                      Favorites
                    </span>
                      <div className={`${isExpanded ? "ml-auto" : "absolute -top-1 -right-1"}`}>
                        <FavoritesCount />
                      </div>
                    </div>
                  </Button>
                </Link>
              </div>
            </div>

            <Separator />

            {/* User Section */}
            <div className="p-4">
              {userInfo ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                          variant="ghost"
                          className={`w-full justify-start gap-3 h-auto p-3 ${
                              isExpanded ? "" : "px-2"
                          }`}
                      >
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={userInfo.avatar} />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {userInfo.username?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className={`flex-1 text-left transition-opacity duration-200 ${
                            isExpanded ? "opacity-100" : "opacity-0 hidden"
                        }`}>
                          <div className="font-medium text-sm truncate">
                            {userInfo.username}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {userInfo.isAdmin ? "Administrator" : "Customer"}
                          </div>
                        </div>
                        <ChevronDown className={`h-4 w-4 transition-opacity duration-200 ${
                            isExpanded ? "opacity-100" : "opacity-0 hidden"
                        }`} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56 ml-2">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />

                      {userInfo.isAdmin && (
                          <>
                            <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wider">
                              Admin
                            </DropdownMenuLabel>
                            {adminItems.map((item) => (
                                <DropdownMenuItem key={item.to} asChild>
                                  <Link to={item.to} className="flex items-center gap-2">
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                  </Link>
                                </DropdownMenuItem>
                            ))}
                            <DropdownMenuSeparator />
                          </>
                      )}

                      <DropdownMenuItem asChild>
                        <Link to="/profile" className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Profile
                        </Link>
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                          onClick={logoutHandler}
                          className="flex items-center gap-2 text-destructive focus:text-destructive"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
              ) : (
                  <div className="flex flex-col gap-2">
                    <Link to="/login">
                      <Button
                          variant="outline"
                          className={`w-full justify-start gap-3 ${
                              isExpanded ? "px-3" : "px-2"
                          }`}
                          size="sm"
                      >
                        <LogIn className="h-5 w-5" />
                        <span className={`transition-opacity duration-200 ${
                            isExpanded ? "opacity-100" : "opacity-0 hidden"
                        }`}>
                          Login
                        </span>
                      </Button>
                    </Link>
                    <Link to="/register">
                      <Button
                          className={`w-full justify-start gap-3 btn-gradient ${
                              isExpanded ? "px-3" : "px-2"
                          }`}
                          size="sm"
                      >
                        <UserPlus className="h-5 w-5" />
                        <span className={`transition-opacity duration-200 ${
                            isExpanded ? "opacity-100" : "opacity-0 hidden"
                        }`}>
                          Register
                        </span>
                      </Button>
                    </Link>
                  </div>
              )}
            </div>
          </div>
        </div>

        {/* Main content spacer */}
        <div className={`transition-all duration-300 ease-in-out ${
            isExpanded ? "lg:ml-64" : "lg:ml-16"
        }`} />
      </>
  );
};

export default Navigation;