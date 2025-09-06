import { useState, useEffect } from "react";
import { Header } from "@/components/common/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner, SpinnerOverlay } from "@/components/common/LoadingSpinner";
import { Trash2, Plus, Minus, ShoppingBag, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const mockCartItems = [
  {
    id: "1",
    title: "Vintage Leather Jacket",
    price: 45.99,
    category: "Clothing",
    image: "/placeholder.svg",
    quantity: 1,
    seller: "Sarah Johnson"
  },
  {
    id: "2",
    title: "iPhone 12 Pro",
    price: 599.99,
    category: "Electronics",
    image: "/placeholder.svg",
    quantity: 1,
    seller: "Mike Chen"
  },
  {
    id: "3",
    title: "Yoga Mat & Blocks",
    price: 25.00,
    category: "Sports",
    image: "/placeholder.svg",
    quantity: 2,
    seller: "Emma Wilson"
  },
];

export const Cart = () => {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Simulate loading cart data
    const timer = setTimeout(() => {
      setCartItems(mockCartItems);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(itemId);
      return;
    }

    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    toast({
      title: "Item removed",
      description: "The item has been removed from your cart."
    });
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateShipping = () => {
    return cartItems.length > 0 ? 5.99 : 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    setIsCheckingOut(true);

    // Simulate checkout process
    await new Promise(resolve => setTimeout(resolve, 3000));

    toast({
      title: "Order placed successfully!",
      description: "Thank you for your purchase. You'll receive a confirmation email shortly."
    });

    setIsCheckingOut(false);
    setCartItems([]);
    navigate("/purchases");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-eco py-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="card-eco">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="skeleton-eco h-20 w-20 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <div className="skeleton-eco h-4 w-3/4" />
                      <div className="skeleton-eco h-4 w-1/2" />
                      <div className="skeleton-eco h-4 w-1/4" />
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
    <div className="min-h-screen bg-background pb-32">
      <Header />
      
      {isCheckingOut && <SpinnerOverlay text="Processing your order..." />}
      
      <main className="container-eco py-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gradient-eco mb-2">
              Shopping Cart
            </h1>
            <p className="text-muted-foreground">
              {cartItems.length === 0 
                ? "Your cart is empty" 
                : `${cartItems.length} item${cartItems.length === 1 ? '' : 's'} in your cart`
              }
            </p>
          </div>

          {cartItems.length === 0 ? (
            /* Empty Cart State */
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
              <p className="text-muted-foreground mb-6">
                Discover amazing second-hand treasures and add them to your cart!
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="card-eco">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        {/* Product Image */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-20 w-20 object-cover rounded-lg"
                        />

                        {/* Product Details */}
                        <div className="flex-1">
                          <h3 className="font-semibold text-card-foreground mb-1">
                            {item.title}
                          </h3>
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              by {item.seller}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-primary">
                              ${item.price.toFixed(2)}
                            </span>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="w-8 text-center font-medium">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="card-eco sticky top-24">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-lg font-semibold">Order Summary</h3>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                        <span>${calculateSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Shipping</span>
                        <span>${calculateShipping().toFixed(2)}</span>
                      </div>
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-semibold">
                          <span>Total</span>
                          <span className="text-primary">
                            ${calculateTotal().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 space-y-3">
                      <Button 
                        variant="eco" 
                        className="w-full"
                        onClick={handleCheckout}
                        disabled={isCheckingOut}
                      >
                        {isCheckingOut ? (
                          <LoadingSpinner size="sm" />
                        ) : (
                          <>
                            <CreditCard className="w-4 h-4 mr-2" />
                            Proceed to Checkout
                          </>
                        )}
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => navigate("/feed")}
                      >
                        Continue Shopping
                      </Button>
                    </div>

                    {/* Security Notice */}
                    <div className="text-xs text-muted-foreground text-center pt-4 border-t">
                      🔒 Secure checkout with 256-bit SSL encryption
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Fixed Checkout Button (Mobile) */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 backdrop-eco border-t lg:hidden">
          <Button 
            variant="eco" 
            className="w-full"
            onClick={handleCheckout}
            disabled={isCheckingOut}
          >
            {isCheckingOut ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <CreditCard className="w-4 h-4 mr-2" />
                Checkout ${calculateTotal().toFixed(2)}
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Cart;