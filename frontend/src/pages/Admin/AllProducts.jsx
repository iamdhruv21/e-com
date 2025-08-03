import { Link } from "react-router-dom";
import moment from "moment";
import { useAllProductsQuery } from "@/redux/api/productApiSlice.js";
import {
  Package,
  Edit,
  DollarSign,
  Search,
  Filter,
  Grid3x3,
  List,
  ArrowRight
} from "lucide-react";
import AdminMenu from "./AdminMenu";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";

const AllProducts = () => {
  const { data: products, isLoading, isError } = useAllProductsQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // grid or list

  const filteredProducts = products?.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const ProductSkeleton = () => (
      <Card className="overflow-hidden">
        <div className="aspect-square relative">
          <Skeleton className="w-full h-full" />
        </div>
        <CardContent className="p-4 space-y-3">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <div className="flex justify-between items-center">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-6 w-16" />
          </div>
        </CardContent>
      </Card>
  );

  const ProductCard = ({ product }) => (
      <Card className="group overflow-hidden product-card border-border/50 hover:border-primary/50 transition-all duration-300">
        <div className="aspect-square relative overflow-hidden bg-secondary/20">
          <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="text-xs">
              {moment(product.createdAt).format("MMM DD")}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4 space-y-3">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4 text-success" />
              <span className="font-bold text-success text-lg">
              {product.price}
            </span>
            </div>
            <Badge variant="outline" className="text-xs">
              Stock: {product.countInStock}
            </Badge>
          </div>

          <Link to={`/admin/product/update/${product._id}`} className="block">
            <Button className="w-full group/btn">
              <Edit className="h-4 w-4 mr-2" />
              Update Product
              <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </Link>
        </CardContent>
      </Card>
  );

  const ProductListItem = ({ product }) => (
      <Card className="group hover:shadow-md transition-all duration-300 border-border/50 hover:border-primary/50">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden bg-secondary/20 flex-shrink-0">
              <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <Badge variant="secondary" className="text-xs">
                  {moment(product.createdAt).format("MMM DD, YYYY")}
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-success" />
                    <span className="font-bold text-success">
                    ${product.price}
                  </span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Stock: {product.countInStock}
                  </Badge>
                </div>

                <Link to={`/admin/product/update/${product._id}`}>
                  <Button size="sm" className="group/btn">
                    <Edit className="h-4 w-4 mr-2" />
                    Update
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
  );

  if (isError) {
    return (
        <div className="min-h-screen bg-background">
          <AdminMenu />
          <div className="xl:ml-[4rem] md:ml-[0rem] p-6">
            <Card className="border-destructive/50">
              <CardContent className="p-6 text-center">
                <div className="text-destructive text-lg font-medium">
                  Error loading products
                </div>
                <p className="text-muted-foreground mt-2">
                  Please try refreshing the page
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-background">
        <AdminMenu />

        <div className="xl:ml-[4rem] md:ml-[0rem] p-6 space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-2">
                  <Package className="h-8 w-8" />
                  All Products
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isLoading ? "Loading..." : `Manage your ${products?.length || 0} products`}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {/* Products Grid/List */}
          {isLoading ? (
              <div className={
                viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    : "space-y-4"
              }>
                {Array.from({ length: 8 }).map((_, i) => (
                    <ProductSkeleton key={i} />
                ))}
              </div>
          ) : filteredProducts?.length > 0 ? (
              <>
                {viewMode === "grid" ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredProducts.map((product) => (
                          <ProductCard key={product._id} product={product} />
                      ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                      {filteredProducts.map((product) => (
                          <ProductListItem key={product._id} product={product} />
                      ))}
                    </div>
                )}
              </>
          ) : (
              <Card className="border-dashed">
                <CardContent className="p-12 text-center">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No products found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? "Try adjusting your search terms" : "Start by creating your first product"}
                  </p>
                </CardContent>
              </Card>
          )}
        </div>
      </div>
  );
};

export default AllProducts;