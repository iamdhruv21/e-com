import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from "@/redux/api/productApiSlice.js";
import Rating from "./Ratings";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import { addToCart } from "@/redux/features/cart/cartSlice.js";
import {
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
    ArrowLeft,
  Star,
  Package,
  Store,
  Clock,
  Minus,
  Plus
} from "lucide-react";
import moment from "moment";
import ProductTabs from "./ProductTabs.jsx";
import HeartIcon from "./HeartIcon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const Product = () => {
  const { id: productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const {
    data: product,
    isLoading,
    refetch,
    error,
  } = useGetProductDetailsQuery(productId);

  const { userInfo } = useSelector((state) => state.auth);

  const [createReview, { isLoading: loadingProductReview }] =
      useCreateReviewMutation();

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success("Product added to cart!");
    navigate("/cart");
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success("Review created successfully");
      setRating(0);
      setComment("");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const incrementQty = () => {
    if (qty < product.countInStock) {
      setQty(qty + 1);
    }
  };

  const decrementQty = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  return (
      <div className="min-h-screen bg-background">
        {isLoading ? (
            <div className="flex items-center justify-center min-h-screen">
              <Loader />
            </div>
        ) : error ? (
            <div className="container-xl py-8">
              <Message variant="danger">
                {error?.data?.message || error.error}
              </Message>
            </div>
        ) : (
            <div className="container-7xl py-6 space-y-8">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="hover:bg-secondary/80 -ml-2"
                >
                  <Link to="/" className="flex items-center gap-2">
                    <ArrowLeft className="h-3 w-3" />
                    Back to Products
                  </Link>
                </Button>
              </div>

              {/* Main Product Section */}
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Product Image */}
                <div className="space-y-4">
                  <div className="relative group">
                    <div className="aspect-square overflow-hidden rounded-2xl bg-secondary/20 shadow-lg">
                      <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4">
                        <HeartIcon product={product} />
                      </div>
                      {product.countInStock === 0 && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <Badge variant="destructive" className="text-lg py-2 px-4">
                              Out of Stock
                            </Badge>
                          </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Product Information */}
                <div className="space-y-6">
                  {/* Product Title & Price */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
                        {product.name}
                      </h1>
                      {product.countInStock < 10 && product.countInStock > 0 && (
                          <Badge variant="outline" className="stock-low">
                            Only {product.countInStock} left!
                          </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold price-text">
                    ${product.price}
                  </span>
                      <div className="flex items-center gap-2">
                        <Rating
                            value={product.rating}
                            text={`${product.numReviews} reviews`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Product Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <Separator />

                  {/* Product Details Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Store className="h-4 w-4 text-primary" />
                        Brand
                      </div>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                    </Card>

                    <Card className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Package className="h-4 w-4 text-primary" />
                        In Stock
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {product.countInStock > 0 ? product.countInStock : "Out of stock"}
                      </p>
                    </Card>

                    <Card className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Star className="h-4 w-4 text-primary" />
                        Reviews
                      </div>
                      <p className="text-sm text-muted-foreground">{product.numReviews} reviews</p>
                    </Card>

                    <Card className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Clock className="h-4 w-4 text-primary" />
                        Added
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {moment(product.createdAt).fromNow()}
                      </p>
                    </Card>
                  </div>

                  {/* Quantity Selector & Add to Cart */}
                  {product.countInStock > 0 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Quantity</label>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border rounded-lg">
                              <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={decrementQty}
                                  disabled={qty <= 1}
                                  className="h-10 w-10 rounded-r-none"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <div className="h-10 w-16 flex items-center justify-center border-x bg-secondary/20 text-sm font-medium">
                                {qty}
                              </div>
                              <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={incrementQty}
                                  disabled={qty >= product.countInStock}
                                  className="h-10 w-10 rounded-l-none"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <span className="text-sm text-muted-foreground">
                        {product.countInStock} available
                      </span>
                          </div>
                        </div>

                        <Button
                            onClick={addToCartHandler}
                            size="lg"
                            className="w-full btn-gradient text-base font-medium h-12"
                        >
                          <ShoppingCart className="h-5 w-5 mr-2" />
                          Add to Cart - ${(product.price * qty).toFixed(2)}
                        </Button>
                      </div>
                  )}

                  {product.countInStock === 0 && (
                      <Button size="lg" className="w-full h-12" disabled>
                        <Package className="h-5 w-5 mr-2" />
                        Out of Stock
                      </Button>
                  )}

                  {/* Features */}
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="flex flex-col items-center text-center space-y-2 p-3 rounded-lg bg-secondary/20">
                      <Truck className="h-6 w-6 text-primary" />
                      <span className="text-xs font-medium">Free Shipping</span>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-2 p-3 rounded-lg bg-secondary/20">
                      <Shield className="h-6 w-6 text-primary" />
                      <span className="text-xs font-medium">Secure Payment</span>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-2 p-3 rounded-lg bg-secondary/20">
                      <RotateCcw className="h-6 w-6 text-primary" />
                      <span className="text-xs font-medium">Easy Returns</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Tabs */}
              <div className="mt-16">
                <ProductTabs
                    loadingProductReview={loadingProductReview}
                    userInfo={userInfo}
                    submitHandler={submitHandler}
                    rating={rating}
                    setRating={setRating}
                    comment={comment}
                    setComment={setComment}
                    product={product}
                />
              </div>
            </div>
        )}
      </div>
  );
};

export default Product;