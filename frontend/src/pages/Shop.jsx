import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Filter,
  Search,
  RotateCcw,
  Package,
  Tag,
  DollarSign,
  Grid3X3,
  List,
  SlidersHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useGetFilteredProductsQuery } from "../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../redux/api/categoryApiSlice";
import {
  setCategories,
  setProducts,
  setChecked,
} from "../redux/features/shop/shopSlice";
import Loader from "../components/Loader";
import ProductCard from "./Products/ProductCard";

const Shop = () => {
  const dispatch = useDispatch();
  const { categories, products, checked, radio } = useSelector(
      (state) => state.shop
  );

  const categoriesQuery = useFetchCategoriesQuery();
  const [priceFilter, setPriceFilter] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProductsQuery = useGetFilteredProductsQuery({
    checked,
    radio,
  });

  const isLoading = categoriesQuery.isLoading || filteredProductsQuery.isLoading;
  const hasProducts = products && products.length > 0;
  const hasFiltersApplied = checked.length > 0 || radio.length > 0 || priceFilter;

  useEffect(() => {
    if (!categoriesQuery.isLoading && categoriesQuery.data) {
      dispatch(setCategories(categoriesQuery.data));
    }
  }, [categoriesQuery.data, categoriesQuery.isLoading, dispatch]);

  useEffect(() => {
    if (!filteredProductsQuery.isLoading && filteredProductsQuery.data) {
      let filteredProducts = filteredProductsQuery.data;

      // Apply price filter if set
      if (priceFilter) {
        filteredProducts = filteredProducts.filter(
            (product) => {
              return (
                  product.price.toString().includes(priceFilter) ||
                  product.price === parseInt(priceFilter, 10)
              );
            }
        );
      }

      dispatch(setProducts(filteredProducts));
    }
  }, [checked, radio, filteredProductsQuery.data, filteredProductsQuery.isLoading, dispatch, priceFilter]);

  const handleBrandClick = (brand) => {
    const productsByBrand = filteredProductsQuery.data?.filter(
        (product) => product.brand === brand
    );
    dispatch(setProducts(productsByBrand));
  };

  const handleCheck = (value, id) => {
    const updatedChecked = value
        ? [...checked, id]
        : checked.filter((c) => c !== id);
    dispatch(setChecked(updatedChecked));
  };

  const uniqueBrands = [
    ...Array.from(
        new Set(
            filteredProductsQuery.data
                ?.map((product) => product.brand)
                .filter((brand) => brand !== undefined)
        )
    ),
  ];

  const handlePriceChange = (e) => {
    setPriceFilter(e.target.value);
  };

  const handleReset = () => {
    setPriceFilter("");
    dispatch(setChecked([]));
    // Reset radio filters by reloading the page or implementing radio reset
    window.location.reload();
  };

  const FilterContent = () => (
      <div className="space-y-6">
        {/* Categories Filter */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            <h3 className="font-semibold">Categories</h3>
          </div>
          <div className="space-y-3">
            {categories?.map((category) => (
                <div key={category._id} className="flex items-center space-x-2">
                  <Checkbox
                      id={category._id}
                      checked={checked.includes(category._id)}
                      onCheckedChange={(value) => handleCheck(value, category._id)}
                  />
                  <Label
                      htmlFor={category._id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {category.name}
                  </Label>
                </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Brands Filter */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <h3 className="font-semibold">Brands</h3>
          </div>
          <RadioGroup onValueChange={handleBrandClick}>
            {uniqueBrands?.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <RadioGroupItem value={brand} id={brand} />
                  <Label htmlFor={brand} className="text-sm font-medium">
                    {brand}
                  </Label>
                </div>
            ))}
          </RadioGroup>
        </div>

        <Separator />

        {/* Price Filter */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            <h3 className="font-semibold">Price Filter</h3>
          </div>
          <div className="space-y-2">
            <Label htmlFor="price-filter">Enter price</Label>
            <Input
                id="price-filter"
                type="text"
                placeholder="e.g. 100"
                value={priceFilter}
                onChange={handlePriceChange}
                className="w-full"
            />
          </div>
        </div>

        <Separator />

        {/* Reset Button */}
        <Button
            variant="outline"
            onClick={handleReset}
            className="w-full"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset Filters
        </Button>
      </div>
  );

  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container-7xl py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Package className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold">Shop</h1>
            </div>
            <p className="text-muted-foreground">
              Discover our complete collection of products
            </p>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar Filter */}
            <div className="hidden lg:block w-80">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FilterContent />
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Mobile Filter + View Controls */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden">
                        <SlidersHorizontal className="h-4 w-4 mr-2" />
                        Filters
                        {hasFiltersApplied && (
                            <Badge variant="destructive" className="ml-2 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs">
                              !
                            </Badge>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SheetHeader>
                        <SheetTitle className="flex items-center gap-2">
                          <Filter className="h-5 w-5" />
                          Filters
                        </SheetTitle>
                        <SheetDescription>
                          Filter products by category, brand, and price
                        </SheetDescription>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>

                  {/* Results Count */}
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {isLoading ? "Loading..." : `${products?.length || 0} Products`}
                    </Badge>
                    {hasFiltersApplied && (
                        <Badge variant="outline">
                          Filtered
                        </Badge>
                    )}
                  </div>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-1 border rounded-lg p-1">
                  <Button
                      variant={viewMode === "grid" ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                      variant={viewMode === "list" ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Products Grid/List */}
              {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader />
                  </div>
              ) : !hasProducts ? (
                  <Card className="p-12 text-center">
                    <CardContent className="space-y-4">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                        <Search className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-semibold">No Products Found</h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        {hasFiltersApplied
                            ? "No products match your current filters. Try adjusting your search criteria."
                            : "No products are currently available. Please check back later."
                        }
                      </p>
                      {hasFiltersApplied && (
                          <Button onClick={handleReset} variant="outline">
                            <RotateCcw className="h-4 w-4 mr-2" />
                            Clear Filters
                          </Button>
                      )}
                    </CardContent>
                  </Card>
              ) : (
                  <div className={`grid gap-6 ${
                      viewMode === "grid"
                          ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                          : "grid-cols-1"
                  }`}>
                    {products.map((product) => (
                        <div key={product._id} className={`${
                            viewMode === "list" ? "w-full" : ""
                        } transition-all duration-300 hover:scale-[1.02]`}>
                          <ProductCard p={product} />
                        </div>
                    ))}
                  </div>
              )}
            </div>
          </div>
        </div>
      </div>
  );
};

export default Shop;