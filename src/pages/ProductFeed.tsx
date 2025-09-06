import { useState, useEffect } from "react";
import { Header } from "@/components/common/Header";
import { ProductCard, ProductCardSkeleton } from "@/components/common/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = ["All", "Electronics", "Clothing", "Home & Garden", "Books", "Sports", "Toys"];

const mockProducts = [
  {
    id: "1",
    title: "Vintage Leather Jacket",
    price: 45.99,
    category: "Clothing",
    image: "/placeholder.svg",
    description: "Beautiful vintage leather jacket in excellent condition",
    isFavorite: false,
  },
  {
    id: "2",
    title: "iPhone 12 Pro",
    price: 599.99,
    category: "Electronics",
    image: "/placeholder.svg",
    description: "Unlocked iPhone 12 Pro with minimal wear",
    isFavorite: true,
  },
  {
    id: "3",
    title: "Designer Handbag",
    price: 89.99,
    category: "Clothing",
    image: "/placeholder.svg",
    description: "Authentic designer handbag, gently used",
    isFavorite: false,
  },
  {
    id: "4",
    title: "Yoga Mat & Blocks",
    price: 25.00,
    category: "Sports",
    image: "/placeholder.svg",
    description: "Eco-friendly yoga set with mat and blocks",
    isFavorite: false,
  },
  {
    id: "5",
    title: "Plant Collection",
    price: 35.99,
    category: "Home & Garden",
    image: "/placeholder.svg",
    description: "Set of 3 indoor plants perfect for beginners",
    isFavorite: true,
  },
  {
    id: "6",
    title: "Vintage Camera",
    price: 120.00,
    category: "Electronics",
    image: "/placeholder.svg",
    description: "Classic film camera in working condition",
    isFavorite: false,
  },
];

export const ProductFeed = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleViewProduct = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient-eco mb-4">
            Discover Sustainable Treasures
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find amazing second-hand items while helping the planet. Every purchase makes a difference!
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-4 mb-6 overflow-x-auto pb-2">
          <div className="flex items-center space-x-2 min-w-fit">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Filter:</span>
          </div>
          <div className="flex space-x-2 min-w-fit">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`cursor-pointer whitespace-nowrap transition-all hover:scale-105 ${
                  selectedCategory === category 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-primary/10"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid-eco-products">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  isFavorite: favorites.has(product.id),
                }}
                onFavorite={handleFavorite}
                onView={handleViewProduct}
              />
            ))
          )}
        </div>

        {/* Empty State */}
        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-lg font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or check back later for new listings.
            </p>
            <Button 
              variant="eco" 
              onClick={() => navigate("/add-product")}
            >
              <Plus className="w-4 h-4 mr-2" />
              List Your First Item
            </Button>
          </div>
        )}
      </main>

      {/* Floating Add Button */}
      <Button
        variant="floating"
        size="floating-icon"
        onClick={() => navigate("/add-product")}
        className="animate-float"
        title="Add Product"
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
};

export default ProductFeed;