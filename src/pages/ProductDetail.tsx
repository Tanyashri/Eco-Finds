import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/common/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, Share2, ShoppingCart, MessageCircle, MapPin, Calendar, Eye, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockProduct = {
  id: "1",
  title: "Vintage Leather Jacket",
  price: 45.99,
  originalPrice: 120.00,
  category: "Clothing",
  condition: "Excellent",
  description: "This beautiful vintage leather jacket is in excellent condition with minimal wear. Perfect for anyone looking to add a timeless piece to their wardrobe. The jacket features classic styling with a comfortable fit. All zippers and buttons are in working order. Smoke-free home.",
  images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  seller: {
    name: "Sarah Johnson",
    avatar: "/placeholder.svg",
    rating: 4.8,
    totalSales: 24,
    memberSince: "2022",
    location: "San Francisco, CA"
  },
  stats: {
    views: 89,
    likes: 12,
    postedDays: 3
  },
  isFavorite: false,
  isAvailable: true
};

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [product, setProduct] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Simulate loading product details
    const timer = setTimeout(() => {
      setProduct(mockProduct);
      setIsFavorite(mockProduct.isFavorite);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  const handleAddToCart = () => {
    toast({
      title: "Added to cart!",
      description: "This item has been added to your shopping cart."
    });
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from favorites" : "Added to favorites",
      description: isFavorite 
        ? "Item removed from your favorites." 
        : "Item saved to your favorites."
    });
  };

  const handleShare = () => {
    navigator.share?.({
      title: product?.title,
      text: `Check out this ${product?.title} on EcoFinds`,
      url: window.location.href
    }).catch(() => {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Product link has been copied to your clipboard."
      });
    });
  };

  const handleContactSeller = () => {
    toast({
      title: "Message sent!",
      description: "Your message has been sent to the seller."
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-eco py-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Image Skeleton */}
              <div className="space-y-4">
                <div className="skeleton-eco h-96 w-full rounded-2xl" />
                <div className="flex space-x-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="skeleton-eco h-20 w-20 rounded-lg" />
                  ))}
                </div>
              </div>

              {/* Content Skeleton */}
              <div className="space-y-6">
                <div className="skeleton-eco h-8 w-3/4" />
                <div className="skeleton-eco h-6 w-1/4" />
                <div className="skeleton-eco h-20 w-full" />
                <div className="skeleton-eco h-12 w-full" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-eco py-6">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Product not found</h2>
            <Button onClick={() => navigate("/feed")}>
              Back to Feed
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-6">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="w-full h-96 object-cover rounded-2xl"
                />
                
                {/* Image Navigation */}
                {product.images.length > 1 && (
                  <>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute left-4 top-1/2 transform -translate-y-1/2"
                      onClick={() => setSelectedImage(Math.max(0, selectedImage - 1))}
                      disabled={selectedImage === 0}
                    >
                      ←
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute right-4 top-1/2 transform -translate-y-1/2"
                      onClick={() => setSelectedImage(Math.min(product.images.length - 1, selectedImage + 1))}
                      disabled={selectedImage === product.images.length - 1}
                    >
                      →
                    </Button>
                  </>
                )}
              </div>

              {/* Thumbnail Images */}
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image: string, index: number) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className={`h-20 w-20 object-cover rounded-lg cursor-pointer border-2 transition-colors ${
                      selectedImage === index 
                        ? "border-primary" 
                        : "border-transparent hover:border-border"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              {/* Title and Price */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-3xl font-bold text-card-foreground">{product.title}</h1>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleToggleFavorite}
                    >
                      <Heart 
                        className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleShare}
                    >
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-3xl font-bold text-primary">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                  <Badge variant="success" className="text-sm">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                  </Badge>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{product.category}</Badge>
                  <Badge variant="outline">{product.condition}</Badge>
                  <Badge variant={product.isAvailable ? "default" : "destructive"}>
                    {product.isAvailable ? "Available" : "Sold"}
                  </Badge>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{product.stats.views} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>{product.stats.likes} likes</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Posted {product.stats.postedDays} days ago</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Seller Info */}
              <Card className="card-eco">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={product.seller.avatar} />
                      <AvatarFallback>{product.seller.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{product.seller.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>⭐ {product.seller.rating} ({product.seller.totalSales} sales)</span>
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {product.seller.location}
                        </span>
                        <span>Member since {product.seller.memberSince}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button 
                  variant="eco" 
                  size="lg" 
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!product.isAvailable}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.isAvailable ? "Add to Cart" : "Sold Out"}
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={handleContactSeller}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contact Seller
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;