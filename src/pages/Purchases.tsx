import { useState, useEffect } from "react";
import { Header } from "@/components/common/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Package, Star, MessageCircle, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockPurchases = [
  {
    id: "order-001",
    date: "2024-01-15",
    status: "delivered",
    total: 45.99,
    items: [
      {
        id: "1",
        title: "Vintage Leather Jacket",
        price: 45.99,
        image: "/placeholder.svg",
        seller: "Sarah Johnson",
        category: "Clothing"
      }
    ]
  },
  {
    id: "order-002",
    date: "2024-01-10",
    status: "shipped",
    total: 624.99,
    items: [
      {
        id: "2",
        title: "iPhone 12 Pro",
        price: 599.99,
        image: "/placeholder.svg",
        seller: "Mike Chen",
        category: "Electronics"
      },
      {
        id: "3",
        title: "Yoga Mat & Blocks",
        price: 25.00,
        image: "/placeholder.svg",
        seller: "Emma Wilson",
        category: "Sports"
      }
    ]
  },
  {
    id: "order-003",
    date: "2024-01-05",
    status: "delivered",
    total: 89.99,
    items: [
      {
        id: "4",
        title: "Designer Handbag",
        price: 89.99,
        image: "/placeholder.svg",
        seller: "Lisa Park",
        category: "Clothing"
      }
    ]
  },
];

const statusConfig = {
  delivered: { label: "Delivered", variant: "default" as const, color: "text-success" },
  shipped: { label: "Shipped", variant: "secondary" as const, color: "text-primary" },
  processing: { label: "Processing", variant: "outline" as const, color: "text-accent" },
  cancelled: { label: "Cancelled", variant: "destructive" as const, color: "text-destructive" },
};

export const Purchases = () => {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading purchase data
    const timer = setTimeout(() => {
      setPurchases(mockPurchases);
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleReorder = (items: any[]) => {
    console.log("Reordering items:", items);
    // Add items back to cart logic would go here
  };

  const handleReview = (item: any) => {
    console.log("Writing review for:", item);
    // Navigate to review form
  };

  const handleContactSeller = (seller: string) => {
    console.log("Contacting seller:", seller);
    // Open message dialog
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-eco py-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="card-eco">
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="skeleton-eco h-4 w-32" />
                      <div className="skeleton-eco h-3 w-24" />
                    </div>
                    <div className="skeleton-eco h-6 w-20" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-4">
                      <div className="skeleton-eco h-16 w-16 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <div className="skeleton-eco h-4 w-3/4" />
                        <div className="skeleton-eco h-3 w-1/2" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gradient-eco mb-2">
              Purchase History
            </h1>
            <p className="text-muted-foreground">
              Track your orders and manage your past purchases
            </p>
          </div>

          {purchases.length === 0 ? (
            /* Empty State */
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-lg font-semibold mb-2">No purchases yet</h3>
              <p className="text-muted-foreground mb-6">
                Start shopping to see your purchase history here!
              </p>
              <Button 
                variant="eco" 
                onClick={() => navigate("/feed")}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {purchases.map((order) => (
                <Card key={order.id} className="card-eco">
                  <CardContent className="p-6">
                    {/* Order Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 space-y-2 md:space-y-0">
                      <div>
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-semibold text-lg">
                            Order #{order.id}
                          </h3>
                          <Badge 
                            variant={statusConfig[order.status as keyof typeof statusConfig].variant}
                          >
                            {statusConfig[order.status as keyof typeof statusConfig].label}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(order.date)}
                          </span>
                          <span className="flex items-center">
                            <Package className="w-4 h-4 mr-1" />
                            {order.items.length} item{order.items.length === 1 ? '' : 's'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">
                          ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-16 w-16 object-cover rounded-lg"
                          />
                          
                          <div className="flex-1">
                            <h4 className="font-medium text-card-foreground mb-1">
                              {item.title}
                            </h4>
                            <div className="flex items-center space-x-2 mb-1">
                              <Badge variant="outline" className="text-xs">
                                {item.category}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                by {item.seller}
                              </span>
                            </div>
                            <p className="font-semibold text-primary">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>

                          {/* Item Actions */}
                          <div className="flex flex-col space-y-2">
                            {order.status === "delivered" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleReview(item)}
                              >
                                <Star className="w-3 h-3 mr-1" />
                                Review
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleContactSeller(item.seller)}
                            >
                              <MessageCircle className="w-3 h-3 mr-1" />
                              Contact
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Actions */}
                    <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t">
                      <Button
                        variant="eco-secondary"
                        size="sm"
                        onClick={() => navigate(`/order/${order.id}`)}
                      >
                        View Details
                      </Button>
                      
                      {order.status === "delivered" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReorder(order.items)}
                        >
                          <Package className="w-3 h-3 mr-1" />
                          Reorder
                        </Button>
                      )}
                      
                      {order.status === "shipped" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => console.log("Track order:", order.id)}
                        >
                          Track Package
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Purchases;