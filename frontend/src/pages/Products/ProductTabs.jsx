import { Link } from "react-router-dom";
import Ratings from "./Ratings";
import { useGetTopProductsQuery } from "@/redux/api/productApiSlice.js";
import SmallProduct from "./SmallProduct";
import Loader from "../../components/Loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Star, Edit3, Calendar, User } from "lucide-react";
import moment from "moment";

const ProductTabs = ({
                       loadingProductReview,
                       userInfo,
                       submitHandler,
                       rating,
                       setRating,
                       comment,
                       setComment,
                       product,
                     }) => {
  const { data, isLoading } = useGetTopProductsQuery();

  if (isLoading) {
    return (
        <div className="flex items-center justify-center py-12">
          <Loader />
        </div>
    );
  }

  const getRatingText = (rating) => {
    const ratings = {
      1: "Poor",
      2: "Fair",
      3: "Good",
      4: "Very Good",
      5: "Excellent"
    };
    return ratings[rating] || "Select Rating";
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return "text-success";
    if (rating >= 3) return "text-warning";
    return "text-destructive";
  };

  return (
      <div className="w-full">
        <Tabs defaultValue="reviews" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-fit lg:grid-cols-3 mb-8">
            <TabsTrigger value="write-review" className="flex items-center gap-2">
              <Edit3 className="h-4 w-4" />
              Write Review
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              All Reviews ({product.reviews?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="related" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Related Products
            </TabsTrigger>
          </TabsList>

          {/* Write Review Tab */}
          <TabsContent value="write-review" className="space-y-6">
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Edit3 className="h-5 w-5 text-primary" />
                  Write Your Review
                </CardTitle>
              </CardHeader>
              <CardContent>
                {userInfo ? (
                    <form onSubmit={submitHandler} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="rating" className="text-base font-medium">
                          Rating
                        </Label>
                        <Select
                            value={rating.toString()}
                            onValueChange={(value) => setRating(Number(value))}
                            required
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a rating">
                              {rating > 0 && (
                                  <div className="flex items-center gap-2">
                                    <div className="flex">
                                      {[...Array(5)].map((_, i) => (
                                          <Star
                                              key={i}
                                              className={`h-4 w-4 ${
                                                  i < rating
                                                      ? "fill-warning text-warning"
                                                      : "text-muted-foreground"
                                              }`}
                                          />
                                      ))}
                                    </div>
                                    <span>{getRatingText(rating)}</span>
                                  </div>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">
                              <div className="flex items-center gap-2">
                                <Star className="h-4 w-4 fill-warning text-warning" />
                                <span>1 - Poor</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="2">
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {[...Array(2)].map((_, i) => (
                                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                                  ))}
                                </div>
                                <span>2 - Fair</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="3">
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {[...Array(3)].map((_, i) => (
                                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                                  ))}
                                </div>
                                <span>3 - Good</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="4">
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {[...Array(4)].map((_, i) => (
                                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                                  ))}
                                </div>
                                <span>4 - Very Good</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="5">
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                                  ))}
                                </div>
                                <span>5 - Excellent</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="comment" className="text-base font-medium">
                          Your Review
                        </Label>
                        <Textarea
                            id="comment"
                            placeholder="Share your thoughts about this product..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="min-h-[120px] resize-none"
                            required
                        />
                        <p className="text-sm text-muted-foreground">
                          {comment.length}/500 characters
                        </p>
                      </div>

                      <Button
                          type="submit"
                          disabled={loadingProductReview || !rating || !comment.trim()}
                          className="btn-gradient"
                          size="lg"
                      >
                        {loadingProductReview ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                              Submitting...
                            </>
                        ) : (
                            "Submit Review"
                        )}
                      </Button>
                    </form>
                ) : (
                    <div className="text-center p-8 bg-secondary/20 rounded-lg">
                      <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">Sign in to write a review</h3>
                      <p className="text-muted-foreground mb-4">
                        Share your experience with other customers
                      </p>
                      <Button asChild variant="outline">
                        <Link to="/login">Sign In</Link>
                      </Button>
                    </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">
                Customer Reviews ({product.reviews?.length || 0})
              </h3>
              {product.reviews?.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Ratings value={product.rating} />
                    <span className="text-sm text-muted-foreground">
                  Average rating
                </span>
                  </div>
              )}
            </div>

            {product.reviews?.length === 0 ? (
                <Card className="p-12 text-center">
                  <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Be the first to share your thoughts about this product
                  </p>
                  <Button variant="outline" onClick={() => document.querySelector('[data-state="active"][value="write-review"]')?.click()}>
                    Write First Review
                  </Button>
                </Card>
            ) : (
                <div className="space-y-4">
                  {product.reviews.map((review) => (
                      <Card key={review._id} className="overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback className="bg-primary text-primary-foreground">
                                  {review.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-semibold">{review.name}</h4>
                                <div className="flex items-center gap-2">
                                  <Ratings value={review.rating} size="sm" />
                                  <Badge variant="secondary" className={getRatingColor(review.rating)}>
                                    {getRatingText(review.rating)}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {moment(review.createdAt).format("MMM DD, YYYY")}
                            </div>
                          </div>

                          <p className="text-muted-foreground leading-relaxed">
                            {review.comment}
                          </p>
                        </CardContent>
                      </Card>
                  ))}
                </div>
            )}
          </TabsContent>

          {/* Related Products Tab */}
          <TabsContent value="related" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-6">You might also like</h3>
              {!data ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader />
                  </div>
              ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {data.map((relatedProduct) => (
                        <div key={relatedProduct._id} className="w-full">
                          <SmallProduct product={relatedProduct} />
                        </div>
                    ))}
                  </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
  );
};

export default ProductTabs;