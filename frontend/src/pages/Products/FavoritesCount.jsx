import { useSelector } from "react-redux";
import { Badge } from "@/components/ui/badge";

const FavoritesCount = () => {
  const favorites = useSelector((state) => state.favorites);
  const favoriteCount = favorites.length;

  if (favoriteCount === 0) return null;

  return (
      <div className="absolute -top-2 -right-2 z-10">
        <div className="relative">
          <Badge
              variant="destructive"
              className="h-6 min-w-6 px-1.5 rounded-full bg-destructive text-destructive-foreground text-xs font-bold animate-pulse-slow flex items-center justify-center shadow-lg"
          >
            {favoriteCount > 99 ? "99+" : favoriteCount}
          </Badge>

          {/* Pulse animation ring */}
          <div className="absolute inset-0 rounded-full bg-destructive/30 animate-ping" />
        </div>
      </div>
  );
};

export default FavoritesCount;