import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import {
  ShoppingCart,
  CreditCard,
  MapPin,
  Package,
  ArrowRight,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// import Message from "../../components/Message";
import ProgressSteps from "@/components/ProgressSteps";
import Loader from "@/components/Loader";
import { useCreateOrderMutation } from "@/redux/api/orderApiSlice.js";
import { clearCartItems } from "@/redux/features/cart/cartSlice.js";

const PlaceOrder = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate("/shipping");
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
      toast.success("Order placed successfully! Redirecting to order details...");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to place order. Please try again.");
    }
  };

  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container-7xl py-8 space-y-8">
          {/* Progress Steps */}
          <div className="glass rounded-lg p-6">
            <ProgressSteps step1 step2 step3 />
          </div>

          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold gradient-text">Review Your Order</h1>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Please review your order details below. Once you place your order, you&#39;ll be redirected to the payment page.
            </p>
          </div>

          {cart.cartItems.length === 0 ? (
              <Card className="glass mx-auto max-w-md">
                <CardContent className="pt-6 text-center space-y-4">
                  <ShoppingCart className="h-16 w-16 mx-auto text-muted-foreground" />
                  <div>
                    <h3 className="text-lg font-semibold">Your cart is empty</h3>
                    <p className="text-muted-foreground">Add some items to get started</p>
                  </div>
                  <Button asChild className="btn-gradient">
                    <Link to="/">
                      Continue Shopping
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
          ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Order Items */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Order Items ({cart.cartItems.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-20">Image</TableHead>
                            <TableHead>Product</TableHead>
                            <TableHead className="text-center w-24">Qty</TableHead>
                            <TableHead className="text-right w-24">Price</TableHead>
                            <TableHead className="text-right w-28">Total</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {cart.cartItems.map((item, index) => (
                              <TableRow key={index} className="group hover:bg-muted/50">
                                <TableCell>
                                  <div className="relative overflow-hidden rounded-md">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 object-cover transition-transform group-hover:scale-105"
                                    />
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Link
                                      to={`/product/${item.product}`}
                                      className="font-medium text-primary hover:text-primary/80 transition-colors"
                                  >
                                    {item.name}
                                  </Link>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Badge variant="secondary">{item.qty}</Badge>
                                </TableCell>
                                <TableCell className="text-right font-medium">
                                  ${item.price.toFixed(2)}
                                </TableCell>
                                <TableCell className="text-right font-semibold price-text">
                                  ${(item.qty * item.price).toFixed(2)}
                                </TableCell>
                              </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                  {/* Shipping Information */}
                  <Card className="glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        Shipping Address
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="font-medium">{cart.shippingAddress.address}</p>
                        <p className="text-muted-foreground">
                          {cart.shippingAddress.city}, {cart.shippingAddress.postalCode}
                        </p>
                        <p className="text-muted-foreground">{cart.shippingAddress.country}</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Payment Method */}
                  <Card className="glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Payment Method
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-base">
                          {cart.paymentMethod}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Order Summary */}
                  <Card className="glass">
                    <CardHeader>
                      <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Items ({cart.cartItems.reduce((a, c) => a + c.qty, 0)})
                      </span>
                          <span className="font-medium">${cart.itemsPrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Shipping</span>
                          <span className="font-medium">${cart.shippingPrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Tax</span>
                          <span className="font-medium">${cart.taxPrice}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span className="price-text">${cart.totalPrice}</span>
                        </div>
                      </div>

                      {error && (
                          <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                              {error?.data?.message || "An error occurred while placing your order"}
                            </AlertDescription>
                          </Alert>
                      )}

                      <div className="space-y-3 pt-4">
                        <Button
                            type="button"
                            onClick={placeOrderHandler}
                            disabled={cart.cartItems.length === 0 || isLoading}
                            className="w-full btn-gradient text-lg h-12 group"
                            size="lg"
                        >
                          {isLoading ? (
                              <div className="flex items-center gap-2">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Placing Order...
                              </div>
                          ) : (
                              <div className="flex items-center gap-2">
                                Place Order
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                              </div>
                          )}
                        </Button>

                        <p className="text-xs text-center text-muted-foreground">
                          By placing your order, you agree to our terms and conditions
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
          )}

          {/* Loading Overlay */}
          {isLoading && <Loader />}
        </div>
      </div>
  );
};

export default PlaceOrder;