import { useEffect } from "react";
import { Heart } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "sonner";
import {
  addToFavorites,
  removeFromFavorites,
  setFavorites,
} from "@/redux/features/favorites/favoriteSlice.js";

import {
  addFavoriteToLocalStorage,
  getFavoritesFromLocalStorage,
  removeFavoriteFromLocalStorage,
} from "@/Utils/localStorage.js";

import { Button } from "@/components/ui/button";

const HeartIcon = ({ product }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites) || [];
  const isFavorite = favorites.some((p) => p._id === product._id);

  useEffect(() => {
    const favoritesFromLocalStorage = getFavoritesFromLocalStorage();
    dispatch(setFavorites(favoritesFromLocalStorage));
  }, []);

  const toggleFavorites = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFavorite) {
      dispatch(removeFromFavorites(product));
      removeFavoriteFromLocalStorage(product._id);
      toast.success("Removed from favorites", {
        description: `${product.name} has been removed from your favorites.`,
      });
    } else {
      dispatch(addToFavorites(product));
      addFavoriteToLocalStorage(product);
      toast.success("Added to favorites", {
        description: `${product.name} has been added to your favorites.`,
      });
    }
  };

  return (
      <Button
          variant="ghost"
          size="sm"
          className={`absolute top-2 right-2 z-10 h-9 w-9 p-0 rounded-full transition-all duration-300 group ${
              isFavorite
                  ? "bg-destructive/10 hover:bg-destructive/20 text-destructive"
                  : "bg-background/80 hover:bg-background text-muted-foreground hover:text-destructive backdrop-blur-sm"
          } shadow-lg hover:shadow-xl hover:scale-110`}
          onClick={toggleFavorites}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart
            className={`h-4 w-4 transition-all duration-300 ${
                isFavorite
                    ? "fill-destructive text-destructive scale-110"
                    : "group-hover:scale-110"
            }`}
        />
      </Button>
  );
};

export default HeartIcon;