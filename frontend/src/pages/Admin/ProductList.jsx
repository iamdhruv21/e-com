import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from "@/redux/api/productApiSlice.js";
import { useFetchCategoriesQuery } from "@/redux/api/categoryApiSlice.js";
import { toast } from "sonner";
import {
  Upload,
  Image as ImageIcon,
  Package,
  DollarSign,
  Hash,
  Building2,
  FileText,
  Warehouse,
  Tag,
  Plus,
  X
} from "lucide-react";
import AdminMenu from "./AdminMenu";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const ProductList = () => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState(0);
  const [imageUrl, setImageUrl] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const navigate = useNavigate();

  const [uploadProductImage, { isLoading: isUploading }] = useUploadProductImageMutation();
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const { data: categories, isLoading: categoriesLoading } = useFetchCategoriesQuery();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const requiredFields = { name, description, price, category, quantity, brand, stock };
    const emptyFields = Object.entries(requiredFields)
        .filter(([_, value]) => !value && value !== 0)
        .map(([key]) => key);

    if (emptyFields.length > 0) {
      toast.error(`Please fill in all required fields: ${emptyFields.join(', ')}`);
      return;
    }

    if (!image) {
      toast.error("Please upload a product image");
      return;
    }

    try {
      const productData = new FormData();
      productData.append("image", image);
      productData.append("name", name);
      productData.append("description", description);
      productData.append("price", price);
      productData.append("category", category);
      productData.append("quantity", quantity);
      productData.append("brand", brand);
      productData.append("countInStock", stock);

      const { data } = await createProduct(productData);

      if (data.error) {
        toast.error("Failed to create product. Please try again.");
      } else {
        toast.success(`${data.name} created successfully!`);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create product. Please try again.");
    }
  };

  const uploadFileHandler = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    setUploadProgress(0);

    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success("Image uploaded successfully!");
      setImage(res.image);
      setImageUrl(res.image);
      setUploadProgress(100);
    } catch (error) {
      toast.error(error?.data?.message || error.error || "Failed to upload image");
      setUploadProgress(0);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadFileHandler(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFileHandler(e.dataTransfer.files[0]);
    }
  };

  const removeImage = () => {
    setImage("");
    setImageUrl(null);
    setUploadProgress(0);
  };

  const resetForm = () => {
    setImage("");
    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
    setQuantity("");
    setBrand("");
    setStock(0);
    setImageUrl(null);
    setUploadProgress(0);
  };

  return (
      <div className="min-h-screen bg-background w-full">
        <AdminMenu />

        <div className="max-w-4xl mx-auto p-6 space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
              <Package className="h-8 w-8 text-primary" />
              Create Product
            </h1>
            <p className="text-muted-foreground">
              Add a new product to your inventory with all the necessary details
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Image Upload Section */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-primary" />
                  Product Image
                </CardTitle>
                <CardDescription>
                  Upload a high-quality image of your product (JPG, PNG, WebP)
                </CardDescription>
              </CardHeader>
              <CardContent>
                {imageUrl ? (
                    <div className="space-y-4">
                      <div className="relative group">
                        <img
                            src={imageUrl}
                            alt="Product preview"
                            className="w-full max-w-md mx-auto h-64 object-cover rounded-lg border shadow-sm"
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={removeImage}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="text-center">
                        <Badge variant="secondary" className="bg-success/10 text-success">
                          Image uploaded successfully
                        </Badge>
                      </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                      <div
                          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors
                      ${dragActive
                              ? 'border-primary bg-primary/5'
                              : 'border-muted-foreground/25 hover:border-primary/50'
                          }`}
                          onDragEnter={handleDrag}
                          onDragLeave={handleDrag}
                          onDragOver={handleDrag}
                          onDrop={handleDrop}
                      >
                        <input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={isUploading}
                        />

                        <div className="space-y-4">
                          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                            <Upload className="h-8 w-8 text-primary" />
                          </div>

                          <div>
                            <p className="text-lg font-medium">
                              {dragActive ? "Drop your image here" : "Upload product image"}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              Drag and drop or click to browse • Max 10MB
                            </p>
                          </div>

                          <Button type="button" variant="outline" disabled={isUploading}>
                            {isUploading ? "Uploading..." : "Choose File"}
                          </Button>
                        </div>
                      </div>

                      {isUploading && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Uploading...</span>
                              <span>{uploadProgress}%</span>
                            </div>
                            <Progress value={uploadProgress} className="h-2" />
                          </div>
                      )}
                    </div>
                )}
              </CardContent>
            </Card>

            {/* Basic Information */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Basic Information
                </CardTitle>
                <CardDescription>
                  Enter the basic details about your product
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="productName" className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Product Name *
                  </Label>
                  <Input
                      id="productName"
                      placeholder="Enter product name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="focus:ring-2 focus:ring-primary"
                      required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productPrice" className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Price *
                  </Label>
                  <Input
                      id="productPrice"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="focus:ring-2 focus:ring-primary"
                      required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productBrand" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Brand *
                  </Label>
                  <Input
                      id="productBrand"
                      placeholder="Enter brand name..."
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="focus:ring-2 focus:ring-primary"
                      required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productCategory" className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Category *
                  </Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger className="focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categoriesLoading ? (
                          <SelectItem disabled value="loading">Loading categories...</SelectItem>
                      ) : categories?.length > 0 ? (
                          categories.map((c) => (
                              <SelectItem key={c._id} value={c._id}>
                                {c.name}
                              </SelectItem>
                          ))
                      ) : (
                          <SelectItem disabled value="no-categories">No categories available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="productDescription" className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Description *
                  </Label>
                  <Textarea
                      id="productDescription"
                      placeholder="Enter detailed product description..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-[120px] focus:ring-2 focus:ring-primary resize-none"
                      required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Inventory Information */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Warehouse className="h-5 w-5 text-primary" />
                  Inventory Details
                </CardTitle>
                <CardDescription>
                  Manage stock levels and quantity information
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="productQuantity" className="flex items-center gap-2">
                    <Hash className="h-4 w-4" />
                    Quantity *
                  </Label>
                  <Input
                      id="productQuantity"
                      type="number"
                      min="0"
                      placeholder="0"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="focus:ring-2 focus:ring-primary"
                      required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productStock" className="flex items-center gap-2">
                    <Warehouse className="h-4 w-4" />
                    Count in Stock *
                  </Label>
                  <Input
                      id="productStock"
                      type="number"
                      min="0"
                      placeholder="0"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="focus:ring-2 focus:ring-primary"
                      required
                  />
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  disabled={isCreating}
                  className="order-2 sm:order-1"
              >
                Reset Form
              </Button>
              <Button
                  type="submit"
                  disabled={isCreating || isUploading}
                  className="order-1 sm:order-2 btn-gradient"
              >
                {isCreating ? (
                    <>Creating Product...</>
                ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Product
                    </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
  );
};

export default ProductList;