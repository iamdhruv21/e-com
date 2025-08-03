import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Store,
  Clock,
  Package,
  Truck,
  Shield,
  Minus,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from "@/redux/api/productApiSlice.js";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import moment from "moment";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";
import ProductTabs from "./ProductTabs";
import { addToCart } from "@/redux/features/cart/cartSlice.js";

const ProductDetails = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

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
    } catch (error) {
      toast.error(error?.data || error.message);
    }
  };

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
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

  if (isLoading) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center">
          <Loader />
        </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center">
          <Message variant="danger">
            {error?.data?.message || error.message}
          </Message>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <div className="mb-8">
            <Button
                variant="ghost"
                asChild
                className="group hover:bg-secondary/80 transition-all"
            >
              <Link to="/">
                <ArrowLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
                Back to Products
              </Link>
            </Button>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative group">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-auto rounded-xl shadow-2xl transition-transform group-hover:scale-[1.02]"
                />
                <div className="absolute top-4 right-4">
                  <HeartIcon product={product} />
                </div>
                {product.countInStock === 0 && (
                    <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                      <Badge variant="destructive" className="text-lg px-4 py-2">
                        Out of Stock
                      </Badge>
                    </div>
                )}
              </div>
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              {/* Product Title and Price */}
              <div className="space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4">
                  <Ratings
                      value={product.rating}
                      text={`${product.numReviews} reviews`}
                  />
                </div>
                <p className="text-5xl font-bold price-text">
                  ${product.price}
                </p>
              </div>

              {/*{Product Description *!/*/}
                <div className="space-y-2">
                <h3 className="text-lg font-semibold">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator />

          {/* Product Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="glass border-border/30">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Store className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Brand</p>
                  <p className="font-semibold">{product.brand}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-border/30">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <Package className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">In Stock</p>
                  <p className="font-semibold">{product.countInStock} units</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-border/30">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Added</p>
                  <p className="font-semibold">{moment(product.createAt).fromNow()}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-border/30">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Star className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Reviews</p>
                  <p className="font-semibold">{product.numReviews}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quantity and Add to Cart */}
          {product.countInStock > 0 && (
          <Card className="glass border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Quantity</h3>
                <div className="flex items-center gap-3">
                  <Button
                      variant="outline"
                      size="sm"
                      onClick={decrementQty}
                      disabled={qty <= 1}
                      className="h-8 w-8 p-0"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="font-semibold text-lg w-8 text-center">{qty}</span>
                  <Button
                      variant="outline"
                      size="sm"
                      onClick={incrementQty}
                      disabled={qty >= product.countInStock}
                      className="h-8 w-8 p-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button
                  onClick={addToCartHandler}
                  className="w-full h-12 btn-gradient text-base font-medium group relative overflow-hidden transition-all"
              >
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </div>
              </Button>
            </CardContent>
          </Card>
          )}

          {/* Product Features */}
          <Card className="glass border-border/30">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Why Choose This Product?</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="text-sm">Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-success" />
                  <span className="text-sm">30-day return guarantee</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-warning" />
                  <span className="text-sm">Highly rated by customers</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Product Tabs Section */}
        <div className="mt-16 max-w-7xl mx-auto">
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
    </div>
  );
};

export default ProductDetails;