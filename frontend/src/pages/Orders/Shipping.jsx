import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MapPin, CreditCard, ArrowRight, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  saveShippingAddress,
  savePaymentMethod,
} from "@/redux/features/cart/cartSlice.js";
import ProgressSteps from "../../components/ProgressSteps";

const Shipping = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [paymentMethod, setPaymentMethod] = useState("PayPal");
  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setPostalCode] = useState(
      shippingAddress.postalCode || ""
  );
  const [country, setCountry] = useState(shippingAddress.country || "");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    dispatch(savePaymentMethod(paymentMethod));
    navigate("/placeorder");
  };

  // Payment
  useEffect(() => {
    if (!shippingAddress.address) {
      navigate("/shipping");
    }
  }, [navigate, shippingAddress]);

  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container mx-auto px-4 py-8">
          <ProgressSteps step1 step2 />

          <div className="max-w-4xl mx-auto mt-12">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold gradient-text mb-2">
                Shipping & Payment
              </h1>
              <p className="text-muted-foreground">
                Please provide your shipping details and select a payment method
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Shipping Form */}
              <div className="lg:col-span-2">
                <Card className="glass border-border/50 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="h-5 w-5 text-primary" />
                      Shipping Information
                    </CardTitle>
                    <CardDescription>
                      Enter your delivery address details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <form onSubmit={submitHandler} className="space-y-6">
                      {/* Address Field */}
                      <div className="space-y-2">
                        <Label htmlFor="address" className="text-sm font-medium">
                          Street Address
                        </Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                          <Input
                              id="address"
                              type="text"
                              placeholder="Enter your street address"
                              value={address}
                              required
                              onChange={(e) => setAddress(e.target.value)}
                              className="pl-10 h-11 transition-all focus:ring-2 focus:ring-primary/20"
                          />
                        </div>
                      </div>

                      {/* City and Postal Code Row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city" className="text-sm font-medium">
                            City
                          </Label>
                          <Input
                              id="city"
                              type="text"
                              placeholder="Enter city"
                              value={city}
                              required
                              onChange={(e) => setCity(e.target.value)}
                              className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="postalCode" className="text-sm font-medium">
                            Postal Code
                          </Label>
                          <Input
                              id="postalCode"
                              type="text"
                              placeholder="Postal code"
                              value={postalCode}
                              required
                              onChange={(e) => setPostalCode(e.target.value)}
                              className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
                          />
                        </div>
                      </div>

                      {/* Country Field */}
                      <div className="space-y-2">
                        <Label htmlFor="country" className="text-sm font-medium">
                          Country
                        </Label>
                        <Input
                            id="country"
                            type="text"
                            placeholder="Enter country"
                            value={country}
                            required
                            onChange={(e) => setCountry(e.target.value)}
                            className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
                        />
                      </div>

                      <Separator className="my-6" />

                      {/* Payment Method */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                          <CreditCard className="h-5 w-5 text-primary" />
                          <Label className="text-base font-medium">Payment Method</Label>
                        </div>

                        <RadioGroup
                            value={paymentMethod}
                            onValueChange={setPaymentMethod}
                            className="space-y-3"
                        >
                          <div className="flex items-center space-x-3 p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors">
                            <RadioGroupItem value="PayPal" id="paypal" />
                            <Label htmlFor="paypal" className="flex-1 cursor-pointer">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">PayPal or Credit Card</p>
                                  <p className="text-sm text-muted-foreground">
                                    Pay securely with PayPal or any major credit card
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Shield className="h-4 w-4 text-success" />
                                  <span className="text-xs text-success font-medium">Secure</span>
                                </div>
                              </div>
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      {/* Continue Button */}
                      <Button
                          type="submit"
                          className="w-full h-12 btn-gradient text-base font-medium group relative overflow-hidden transition-all"
                      >
                        <div className="flex items-center gap-2">
                          Continue to Place Order
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <Card className="glass border-border/50 shadow-xl sticky top-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Order Summary</CardTitle>
                    <CardDescription>
                      Review your shipping details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Truck className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Fast Delivery</p>
                          <p className="text-muted-foreground text-xs">3-5 business days</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
                          <Shield className="h-4 w-4 text-success" />
                        </div>
                        <div>
                          <p className="font-medium">Secure Payment</p>
                          <p className="text-muted-foreground text-xs">256-bit SSL encryption</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center">
                          <CreditCard className="h-4 w-4 text-warning" />
                        </div>
                        <div>
                          <p className="font-medium">Easy Returns</p>
                          <p className="text-muted-foreground text-xs">30-day return policy</p>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="text-center text-sm text-muted-foreground">
                      <p>Your order will be processed securely</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Shipping;