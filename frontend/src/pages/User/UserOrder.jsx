import { Link } from "react-router-dom";
import {
    Package,
    Calendar,
    DollarSign,
    Truck,
    Eye,
    Clock,
    CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Message from "@/components/Message";
import Loader from "@/components/Loader";
import { useGetMyOrdersQuery } from "@/redux/api/orderApiSlice.js";

const UserOrder = () => {
    const { data: orders, isLoading, error } = useGetMyOrdersQuery();

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusBadge = (isPaid, isDelivered, type) => {
        if (type === 'payment') {
            return isPaid ? (
                <Badge className="bg-success/10 text-success border-success/20">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Paid
                </Badge>
            ) : (
                <Badge variant="outline" className="border-warning text-warning">
                    <Clock className="h-3 w-3 mr-1" />
                    Pending
                </Badge>
            );
        }

        if (type === 'delivery') {
            return isDelivered ? (
                <Badge className="bg-success/10 text-success border-success/20">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Delivered
                </Badge>
            ) : (
                <Badge variant="outline" className="border-blue-500 text-blue-500">
                    <Truck className="h-3 w-3 mr-1" />
                    In Transit
                </Badge>
            );
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-center min-h-[400px]">
                        <Loader variant="page" />
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
                <div className="container mx-auto px-4 py-8">
                    <div className="max-w-2xl mx-auto">
                        <Message variant="error">
                            {error?.data?.error || error.error || "Failed to load orders"}
                        </Message>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Package className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">My Orders</h1>
                            <p className="text-muted-foreground">Track and manage your order history</p>
                        </div>
                    </div>
                </div>

                {/* Orders Content */}
                {!orders || orders.length === 0 ? (
                    <Card className="glass border-border/50 shadow-xl max-w-md mx-auto">
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                                <Package className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">No Orders Yet</h3>
                            <p className="text-muted-foreground mb-4">
                                You haven&#39;t placed any orders yet. Start shopping to see your orders here.
                            </p>
                            <Button asChild className="btn-gradient">
                                <Link to="/">
                                    Start Shopping
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="glass border-border/50 shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                <span>Order History</span>
                                <Badge variant="secondary">
                                    {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
                                </Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {/* Desktop Table View */}
                            <div className="hidden md:block">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="hover:bg-transparent border-border/50">
                                            <TableHead className="w-20">Product</TableHead>
                                            <TableHead>Order ID</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Total</TableHead>
                                            <TableHead>Payment</TableHead>
                                            <TableHead>Delivery</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {orders.map((order) => (
                                            <TableRow
                                                key={order._id}
                                                className="hover:bg-secondary/50 transition-colors border-border/30"
                                            >
                                                <TableCell>
                                                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-border/30">
                                                        <img
                                                            src={order.orderItems[0]?.image}
                                                            alt="Product"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="font-mono text-sm">
                                                        #{order._id.slice(-8)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        {formatDate(order.createdAt)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2 font-semibold price-text">
                                                        <DollarSign className="h-4 w-4" />
                                                        {order.totalPrice}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(order.isPaid, order.isDelivered, 'payment')}
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(order.isPaid, order.isDelivered, 'delivery')}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <Link to={`/order/${order._id}`}>
                                                            <Eye className="h-4 w-4 mr-2" />
                                                            View Details
                                                        </Link>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Mobile Card View */}
                            <div className="md:hidden space-y-4">
                                {orders.map((order) => (
                                    <Card key={order._id} className="border-border/30">
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-16 h-16 rounded-lg overflow-hidden border border-border/30 flex-shrink-0">
                                                    <img
                                                        src={order.orderItems[0]?.image}
                                                        alt="Product"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0 space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-mono text-sm text-muted-foreground">
                                                          #{order._id.slice(-8)}
                                                        </span>
                                                        <span className="text-sm text-muted-foreground">
                                                          {formatDate(order.createdAt)}
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold price-text text-lg">
                                                          ${order.totalPrice}
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        {getStatusBadge(order.isPaid, order.isDelivered, 'payment')}
                                                        {getStatusBadge(order.isPaid, order.isDelivered, 'delivery')}
                                                    </div>

                                                    <Button variant="outline" size="sm" className="w-full mt-3" asChild>
                                                        <Link to={`/order/${order._id}`}>
                                                            <Eye className="h-4 w-4 mr-2" />
                                                            View Details
                                                        </Link>
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default UserOrder;