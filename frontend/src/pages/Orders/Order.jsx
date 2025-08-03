import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import {
  Package,
  CreditCard,
  Truck,
  CheckCircle,
  XCircle,
  User,
  Mail,
  MapPin,
  DollarSign,
  AlertCircle,
  Clock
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
import Messsage from "../../components/Message";
import Loader from "../../components/Loader";
import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
} from "@/redux/api/orderApiSlice.js";

const Order = () => {
  const { id: orderId } = useParams();

  const {
    data: order,
    refetch,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);

  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] =
      useDeliverOrderMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();

  const {
    data: paypal,
    isLoading: loadingPaPal,
    error: errorPayPal,
  } = useGetPaypalClientIdQuery();

  useEffect(() => {
    if (!errorPayPal && !loadingPaPal && paypal.clientId) {
      const loadingPaPalScript = async () => {
        paypalDispatch({
          type: "resetOptions",
          value: {
            "client-id": paypal.clientId,
            currency: "USD",
          },
        });
        paypalDispatch({ type: "setLoadingStatus", value: "pending" });
      };

      if (order && !order.isPaid) {
        if (!window.paypal) {
          loadingPaPalScript();
        }
      }
    }
  }, [errorPayPal, loadingPaPal, order, paypal, paypalDispatch]);

  function onApprove(data, actions) {
    return actions.order.capture().then(async function (details) {
      try {
        await payOrder({ orderId, details });
        refetch();
        toast.success("Payment successful! Your order has been paid.");
      } catch (error) {
        toast.error(error?.data?.message || error.message);
      }
    });
  }

  function createOrder(data, actions) {
    return actions.order
        .create({
          purchase_units: [{ amount: { value: order.totalPrice } }],
        })
        .then((orderID) => {
          return orderID;
        });
  }

  function onError(err) {
    toast.error(err.message);
  }

  const deliverHandler = async () => {
    try {
      await deliverOrder(orderId);
      refetch();
      toast.success("Order marked as delivered successfully!");
    } catch (error) {
      toast.error("Failed to mark order as delivered");
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <Messsage variant="danger">{error.data.message}</Messsage>;

  return (
      <div className="container-7xl py-8 space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Package className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold gradient-text">Order Details</h1>
              <p className="text-muted-foreground">
                Track your order status and manage payments
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <Badge variant="outline" className="text-base px-3 py-1">
              <Package className="h-4 w-4 mr-2" />
              Order #{order._id}
            </Badge>
            {order.isPaid ? (
                <Badge className="bg-success text-success-foreground">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Paid
                </Badge>
            ) : (
                <Badge variant="destructive">
                  <XCircle className="h-4 w-4 mr-2" />
                  Unpaid
                </Badge>
            )}
            {order.isDelivered ? (
                <Badge className="bg-success text-success-foreground">
                  <Truck className="h-4 w-4 mr-2" />
                  Delivered
                </Badge>
            ) : (
                <Badge variant="secondary">
                  <Clock className="h-4 w-4 mr-2" />
                  Processing
                </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Order Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                {order.orderItems.length === 0 ? (
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>Order is empty</AlertDescription>
                    </Alert>
                ) : (
                    <div className="space-y-4">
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
                          {order.orderItems.map((item, index) => (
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
                                  ${item.price}
                                </TableCell>
                                <TableCell className="text-right font-semibold price-text">
                                  ${(item.qty * item.price).toFixed(2)}
                                </TableCell>
                              </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Actions */}
          <div className="space-y-6">
            {/* Shipping Information */}
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <User className="h-4 w-4 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Customer</p>
                      <p className="font-medium">{order.user.username}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{order.user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-medium">
                        {order.shippingAddress.address}<br />
                        {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
                        {order.shippingAddress.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CreditCard className="h-4 w-4 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Payment Method</p>
                      <p className="font-medium">{order.paymentMethod}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  {order.isPaid ? (
                      <Alert className="border-success bg-success/10">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <AlertDescription className="text-success">
                          Paid on {new Date(order.paidAt).toLocaleDateString()}
                        </AlertDescription>
                      </Alert>
                  ) : (
                      <Alert variant="destructive">
                        <XCircle className="h-4 w-4" />
                        <AlertDescription>Payment pending</AlertDescription>
                      </Alert>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Items</span>
                    <span className="font-medium">${order.itemsPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">${order.shippingPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">${order.taxPrice}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="price-text">${order.totalPrice}</span>
                  </div>
                </div>

                {/* Payment Section */}
                {!order.isPaid && (
                    <div className="space-y-4 pt-4">
                      <Separator />
                      <div>
                        <h4 className="font-medium mb-3 flex items-center gap-2">
                          <CreditCard className="h-4 w-4" />
                          Complete Payment
                        </h4>
                        {loadingPay && <Loader />}
                        {isPending ? (
                            <Loader />
                        ) : (
                            <div className="space-y-3">
                              <PayPalButtons
                                  createOrder={createOrder}
                                  onApprove={onApprove}
                                  onError={onError}
                              />
                            </div>
                        )}
                      </div>
                    </div>
                )}

                {/* Admin Actions */}
                {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
                    <div className="space-y-4 pt-4">
                      <Separator />
                      <div>
                        <h4 className="font-medium mb-3 flex items-center gap-2">
                          <Truck className="h-4 w-4" />
                          Admin Actions
                        </h4>
                        {loadingDeliver ? (
                            <Loader />
                        ) : (
                            <Button
                                onClick={deliverHandler}
                                className="w-full btn-gradient"
                                size="lg"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Mark As Delivered
                            </Button>
                        )}
                      </div>
                    </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
  );
};

export default Order;