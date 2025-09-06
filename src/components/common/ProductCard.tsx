import { Heart, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    price: number;
    category: string;
    image: string;
    description?: string;
    isFavorite?: boolean;
    isOwner?: boolean;
  };
  onFavorite?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
  isLoading?: boolean;
}

export const ProductCard = ({
  product,
  onFavorite,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: ProductCardProps) => {
  if (isLoading) {
    return (
      <div className="card-eco p-4 space-y-3">
        <div className="skeleton-eco h-48 w-full" />
        <div className="skeleton-eco h-4 w-3/4" />
        <div className="skeleton-eco h-4 w-1/2" />
        <div className="skeleton-eco h-6 w-1/4" />
      </div>
    );
  }

  return (
    <div 
      className="card-eco-hover cursor-pointer group"
      onClick={() => onView?.(product.id)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onView?.(product.id);
            }}
            className="backdrop-blur-sm"
          >
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.(product.id);
          }}
        >
          <Heart 
            className={`w-4 h-4 ${product.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </Button>

        {/* Category Badge */}
        <Badge 
          variant="secondary" 
          className="absolute top-2 left-2 backdrop-blur-sm bg-white/80"
        >
          {product.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          {product.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {product.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>

          {/* Owner Actions */}
          {product.isOwner && (
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-primary/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit?.(product.id);
                }}
              >
                <Edit className="w-3 h-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete?.(product.id);
                }}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ProductCardSkeleton = () => (
  <div className="card-eco p-4 space-y-3">
    <div className="skeleton-eco h-48 w-full" />
    <div className="skeleton-eco h-4 w-3/4" />
    <div className="skeleton-eco h-4 w-1/2" />
    <div className="skeleton-eco h-6 w-1/4" />
  </div>
);