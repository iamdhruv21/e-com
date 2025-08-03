import { Folder, Trash2, Plus, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CategoryForm = ({
                        value,
                        setValue,
                        handleSubmit,
                        buttonText = "Submit",
                        handleDelete,
                      }) => {
  const isEditing = buttonText !== "Submit" && buttonText !== "Add Category";

  return (
      <Card className="glass border-border/50 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Folder className="h-5 w-5 text-primary" />
            {isEditing ? "Edit Category" : "Add New Category"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category Name Input */}
            <div className="space-y-2">
              <Label htmlFor="categoryName" className="text-sm font-medium">
                Category Name
              </Label>
              <div className="relative">
                <Folder className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                    id="categoryName"
                    type="text"
                    placeholder="Enter category name"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="pl-10 h-11 transition-all focus:ring-2 focus:ring-primary/20"
                    required
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                  type="submit"
                  className="flex-1 h-11 btn-gradient font-medium group transition-all"
                  disabled={!value.trim()}
              >
                <div className="flex items-center gap-2">
                  {isEditing ? (
                      <Edit className="h-4 w-4" />
                  ) : (
                      <Plus className="h-4 w-4" />
                  )}
                  {buttonText}
                </div>
              </Button>

              {handleDelete && (
                  <Button
                      type="button"
                      onClick={handleDelete}
                      variant="destructive"
                      className="h-11 px-6 font-medium group transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </div>
                  </Button>
              )}
            </div>

            {/* Helper Text */}
            <p className="text-xs text-muted-foreground">
              {isEditing
                  ? "Update the category name and click save to apply changes."
                  : "Create a new category to organize your products better."
              }
            </p>
          </form>
        </CardContent>
      </Card>
  );
};

export default CategoryForm;