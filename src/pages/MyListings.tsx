import { useState, useEffect } from "react";
import { Header } from "@/components/common/Header";
import { ProductCard, ProductCardSkeleton } from "@/components/common/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Package, Eye, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const mockListings = [
  {
    id: "1",
    title: "Vintage Leather Jacket",
    price: 45.99,
    category: "Clothing",
    image: "/placeholder.svg",
    description: "Beautiful vintage leather jacket in excellent condition",
    isOwner: true,
    status: "active",
    views: 24,
    likes: 5,
  },
  {
    id: "2",
    title: "Designer Handbag",
    price: 89.99,
    category: "Clothing",
    image: "/placeholder.svg",
    description: "Authentic designer handbag, gently used",
    isOwner: true,
    status: "sold",
    views: 18,
    likes: 3,
  },
  {
    id: "3",
    title: "Yoga Mat & Blocks",
    price: 25.00,
    category: "Sports",
    image: "/placeholder.svg",
    description: "Eco-friendly yoga set with mat and blocks",
    isOwner: true,
    status: "active",
    views: 12,
    likes: 2,
  },
];

export const MyListings = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<"active" | "sold" | "all">("all");
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setListings(mockListings);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredListings = selectedTab === "all" 
    ? listings 
    : listings.filter(listing => listing.status === selectedTab);

  const handleEdit = (productId: string) => {
    navigate(`/edit-product/${productId}`);
  };

  const handleDelete = async (productId: string) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      setListings(prev => prev.filter(item => item.id !== productId));
      toast({
        title: "Listing deleted",
        description: "Your product has been removed from the marketplace."
      });
    }
  };

  const handleView = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const totalViews = listings.reduce((sum, item) => sum + item.views, 0);
  const totalLikes = listings.reduce((sum, item) => sum + item.likes, 0);
  const activeLiistings = listings.filter(item => item.status === "active").length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gradient-eco mb-2">
            My Listings
          </h1>
          <p className="text-muted-foreground">
            Manage your products and track their performance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="card-eco p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Listings</p>
                <p className="text-2xl font-bold">{activeLiistings}</p>
              </div>
            </div>
          </div>

          <div className="card-eco p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Eye className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">{totalViews}</p>
              </div>
            </div>
          </div>

          <div className="card-eco p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Likes</p>
                <p className="text-2xl font-bold">{totalLikes}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6">
          {[
            { key: "all", label: "All Listings" },
            { key: "active", label: "Active" },
            { key: "sold", label: "Sold" },
          ].map(tab => (
            <Badge
              key={tab.key}
              variant={selectedTab === tab.key ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 ${
                selectedTab === tab.key 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-primary/10"
              }`}
              onClick={() => setSelectedTab(tab.key as any)}
            >
              {tab.label}
            </Badge>
          ))}
        </div>

        {/* Listings Grid */}
        <div className="grid-eco-products">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          ) : (
            filteredListings.map((listing) => (
              <div key={listing.id} className="relative">
                <ProductCard
                  product={listing}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onView={handleView}
                />
                
                {/* Status Badge */}
                <Badge 
                  variant={listing.status === "sold" ? "destructive" : "default"}
                  className="absolute top-2 left-2 z-10"
                >
                  {listing.status === "sold" ? "SOLD" : "ACTIVE"}
                </Badge>

                {/* Stats Overlay */}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                  {listing.views} views • {listing.likes} likes
                </div>
              </div>
            ))
          )}
        </div>

        {/* Empty State */}
        {!isLoading && filteredListings.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-lg font-semibold mb-2">
              {selectedTab === "all" 
                ? "No listings yet" 
                : `No ${selectedTab} listings`
              }
            </h3>
            <p className="text-muted-foreground mb-4">
              {selectedTab === "all"
                ? "Start by listing your first item to begin selling."
                : `You don't have any ${selectedTab} listings at the moment.`
              }
            </p>
            {selectedTab === "all" && (
              <Button 
                variant="eco" 
                onClick={() => navigate("/add-product")}
              >
                <Plus className="w-4 h-4 mr-2" />
                List Your First Item
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyListings;