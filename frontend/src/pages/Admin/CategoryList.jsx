import { useState } from "react";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} from "@/redux/api/categoryApiSlice.js";

import { toast } from "sonner";
import { Plus, Edit, Trash2, Tag, Search, Grid3X3 } from "lucide-react";
import AdminMenu from "./AdminMenu";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";

const CategoryList = () => {
  const { data: categories, isLoading } = useFetchCategoriesQuery();
  const [name, setName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [updatingName, setUpdatingName] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteCategoryMutation();

  // Filter categories based on search term
  const filteredCategories = categories?.filter(category =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleCreateCategory = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      const result = await createCategory({ name: name.trim() }).unwrap();
      if (result.error) {
        toast.error(result.error);
      } else {
        setName("");
        toast.success(`${result.name} category created successfully!`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create category. Please try again.");
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();

    if (!updatingName.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      const result = await updateCategory({
        categoryId: selectedCategory._id,
        updatedCategory: {
          name: updatingName.trim(),
        },
      }).unwrap();

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${result.name} updated successfully!`);
        setSelectedCategory(null);
        setUpdatingName("");
        setModalVisible(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update category. Please try again.");
    }
  };

  const handleDeleteCategory = async () => {
    try {
      const result = await deleteCategory(selectedCategory._id).unwrap();

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${result.name} deleted successfully!`);
        setSelectedCategory(null);
        setDeleteModalVisible(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete category. Please try again.");
    }
  };

  const openEditModal = (category) => {
    setSelectedCategory(category);
    setUpdatingName(category.name);
    setModalVisible(true);
  };

  const openDeleteModal = (category) => {
    setSelectedCategory(category);
    setDeleteModalVisible(true);
  };

  return (
      <div className="min-h-screen bg-background">
        <AdminMenu />

        <div className="xl:ml-[4rem] md:ml-[0rem] p-6 space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
              <Tag className="h-8 w-8 text-primary" />
              Manage Categories
            </h1>
            <p className="text-muted-foreground">
              Create, edit, and organize your product categories
            </p>
          </div>

          {/* Create Category Form */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />
                Create New Category
              </CardTitle>
              <CardDescription>
                Add a new category to organize your products
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateCategory} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="categoryName">Category Name</Label>
                  <Input
                      id="categoryName"
                      placeholder="Enter category name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex items-end">
                  <Button
                      type="submit"
                      disabled={isCreating || !name.trim()}
                      className="w-full sm:w-auto btn-gradient"
                  >
                    {isCreating ? "Creating..." : "Create Category"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Separator />

          {/* Search and Categories List */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex items-center gap-2">
                <Grid3X3 className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">
                  All Categories
                  {!isLoading && (
                      <Badge variant="secondary" className="ml-2">
                        {filteredCategories.length}
                      </Badge>
                  )}
                </h2>
              </div>

              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                />
              </div>
            </div>

            {/* Categories Grid */}
            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[...Array(8)].map((_, i) => (
                      <Card key={i} className="p-4">
                        <Skeleton className="h-6 w-full mb-3" />
                        <div className="flex gap-2">
                          <Skeleton className="h-8 w-16" />
                          <Skeleton className="h-8 w-16" />
                        </div>
                      </Card>
                  ))}
                </div>
            ) : filteredCategories.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="space-y-3">
                    <Tag className="h-12 w-12 text-muted-foreground mx-auto" />
                    <h3 className="text-lg font-medium text-muted-foreground">
                      {searchTerm ? "No categories found" : "No categories yet"}
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      {searchTerm
                          ? `No categories match "${searchTerm}". Try a different search term.`
                          : "Get started by creating your first product category."
                      }
                    </p>
                  </div>
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredCategories.map((category) => (
                      <Card key={category._id} className="group hover:shadow-md transition-all duration-200 border-l-4 border-l-primary/20 hover:border-l-primary">
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Tag className="h-4 w-4 text-primary" />
                              <h3 className="font-medium truncate flex-1">{category.name}</h3>
                            </div>

                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => openEditModal(category)}
                                  className="flex-1 h-8"
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => openDeleteModal(category)}
                                  className="flex-1 h-8 text-destructive hover:text-destructive-foreground hover:bg-destructive"
                              >
                                <Trash2 className="h-3 w-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                  ))}
                </div>
            )}
          </div>

          {/* Edit Modal */}
          <Dialog open={modalVisible} onOpenChange={setModalVisible}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Edit className="h-5 w-5 text-primary" />
                  Edit Category
                </DialogTitle>
                <DialogDescription>
                  Make changes to the category name. Click save when you&#39;re done.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleUpdateCategory} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="editCategoryName">Category Name</Label>
                  <Input
                      id="editCategoryName"
                      value={updatingName}
                      onChange={(e) => setUpdatingName(e.target.value)}
                      placeholder="Enter category name..."
                      className="focus:ring-2 focus:ring-primary"
                  />
                </div>

                <DialogFooter className="gap-2">
                  <Button
                      type="button"
                      variant="outline"
                      onClick={() => setModalVisible(false)}
                      disabled={isUpdating}
                  >
                    Cancel
                  </Button>
                  <Button
                      type="submit"
                      disabled={isUpdating || !updatingName.trim()}
                      className="btn-gradient"
                  >
                    {isUpdating ? "Saving..." : "Save Changes"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {/* Delete Confirmation Modal */}
          <AlertDialog open={deleteModalVisible} onOpenChange={setDeleteModalVisible}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2">
                  <Trash2 className="h-5 w-5 text-destructive" />
                  Delete Category
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete &#34;<span className="font-medium">{selectedCategory?.name}</span>&#34;?
                  This action cannot be undone and may affect products in this category.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                <AlertDialogAction
                    onClick={handleDeleteCategory}
                    disabled={isDeleting}
                    className="bg-destructive hover:bg-destructive/90"
                >
                  {isDeleting ? "Deleting..." : "Delete Category"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
  );
};

export default CategoryList;