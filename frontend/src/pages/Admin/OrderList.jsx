import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Package, DollarSign, CheckCircle, Clock, Truck, AlertCircle } from "lucide-react";
import { useGetOrdersQuery } from "@/redux/api/orderApiSlice.js";
import AdminMenu from "./AdminMenu";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const OrderList = () => {
  const { data: orders, isLoading, error } = useGetOrdersQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deliveryFilter, setDeliveryFilter] = useState("all");

  // Filter orders based on search and filters
  const filteredOrders = orders?.filter(order => {
    const matchesSearch = order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.user?.username?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" ||
        (statusFilter === "paid" && order.isPaid) ||
        (statusFilter === "pending" && !order.isPaid);
    const matchesDelivery = deliveryFilter === "all" ||
        (deliveryFilter === "delivered" && order.isDelivered) ||
        (deliveryFilter === "pending" && !order.isDelivered);

    return matchesSearch && matchesStatus && matchesDelivery;
  });

  const getStatusBadge = (isPaid) => {
    return isPaid ? (
        <Badge className="bg-success/10 text-success border-success/20 hover:bg-success/20">
          <CheckCircle className="w-3 h-3 mr-1" />
          Paid
        </Badge>
    ) : (
        <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">
          <Clock className="w-3 h-3 mr-1" />
          Pending
        </Badge>
    );
  };

  const getDeliveryBadge = (isDelivered) => {
    return isDelivered ? (
        <Badge className="bg-success/10 text-success border-success/20 hover:bg-success/20">
          <Truck className="w-3 h-3 mr-1" />
          Delivered
        </Badge>
    ) : (
        <Badge variant="secondary" className="bg-destructive/10 text-destructive border-destructive/20">
          <AlertCircle className="w-3 h-3 mr-1" />
          Pending
        </Badge>
    );
  };

  if (isLoading) {
    return (
        <div className="min-h-screen bg-background">
          <AdminMenu />
          <div className="container-7xl py-8">
            <Loader />
          </div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-screen bg-background">
          <AdminMenu />
          <div className="container-7xl py-8">
            <Message variant="danger">
              {error?.data?.message || error.error}
            </Message>
          </div>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-background">
        <AdminMenu />

        <div className="container-7xl py-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Order Management</h1>
              <p className="text-muted-foreground">
                Monitor and manage all customer orders
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="glass border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Package className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Orders</p>
                      <p className="text-2xl font-bold">{orders?.length || 0}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-success/10 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Paid Orders</p>
                      <p className="text-2xl font-bold">
                        {orders?.filter(order => order.isPaid).length || 0}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-success/10 rounded-lg">
                      <Truck className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Delivered</p>
                      <p className="text-2xl font-bold">
                        {orders?.filter(order => order.isDelivered).length || 0}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <DollarSign className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <p className="text-2xl font-bold">
                        ${orders?.reduce((sum, order) => sum + order.totalPrice, 0).toFixed(2) || '0.00'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Filters and Search */}
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Filter Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                      placeholder="Search by Order ID or Username..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="h-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Payment Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Payments</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={deliveryFilter} onValueChange={setDeliveryFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Delivery Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Deliveries</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card className="glass border-border/50 shadow-xl">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50">
                    <TableHead className="w-20">Image</TableHead>
                    <TableHead className="min-w-32">Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Delivery</TableHead>
                    <TableHead className="w-20">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders?.map((order) => (
                      <TableRow key={order._id} className="border-border/50 hover:bg-muted/30">
                        <TableCell>
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                            <img
                                src={order.orderItems[0]?.image}
                                alt="Order item"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.src = '/placeholder-image.jpg';
                                }}
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-mono text-sm font-medium">
                              #{order._id.slice(-8).toUpperCase()}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {order.orderItems.length} item{order.orderItems.length !== 1 ? 's' : ''}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="text-xs">
                                {order.user?.username ? order.user.username.charAt(0).toUpperCase() : 'N'}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">
                                {order.user?.username || "N/A"}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-sm font-medium">
                              {order.createdAt
                                  ? new Date(order.createdAt).toLocaleDateString()
                                  : "N/A"
                              }
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {order.createdAt
                                  ? new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                                  : ""
                              }
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="font-semibold price-text">
                            ${order.totalPrice?.toFixed(2)}
                          </p>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(order.isPaid)}
                        </TableCell>
                        <TableCell>
                          {getDeliveryBadge(order.isDelivered)}
                        </TableCell>
                        <TableCell>
                          <Button
                              variant="ghost"
                              size="sm"
                              asChild
                              className="h-8 w-8 p-0 hover:bg-primary/10"
                          >
                            <Link to={`/order/${order._id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredOrders?.length === 0 && (
                  <div className="text-center py-12">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No orders found</h3>
                    <p className="text-muted-foreground">
                      {searchTerm || statusFilter !== "all" || deliveryFilter !== "all"
                          ? "Try adjusting your search or filters"
                          : "Orders will appear here once customers start purchasing"
                      }
                    </p>
                  </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
  );
};

export default OrderList;