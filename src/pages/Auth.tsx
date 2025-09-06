import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/eco-hero.jpg";

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: ""
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: isLogin ? "Welcome back!" : "Account created!",
      description: isLogin ? "You've been logged in successfully." : "Welcome to EcoFinds!"
    });

    setIsLoading(false);
    navigate("/feed");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Eco Image Background */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Hero Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Sustainable eco-friendly marketplace" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/40 to-success/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
        
        {/* Minimal Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-4 h-4 bg-white/20 rounded-full animate-float-gentle"></div>
          <div className="absolute top-60 right-20 w-3 h-3 bg-success/30 rounded-full animate-float-gentle-delayed"></div>
          <div className="absolute bottom-40 left-16 w-5 h-5 bg-primary/25 rounded-full animate-float-gentle-slow"></div>
        </div>
        
        {/* Floating Text Messages */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 animate-float text-white/30 text-sm font-medium">
            ♻️ Reduce, Reuse, Recycle
          </div>
          <div className="absolute top-40 right-16 animate-float-delayed text-white/25 text-xs">
            🌱 Sustainable Living
          </div>
          <div className="absolute bottom-60 left-20 animate-float-slow text-white/20 text-sm">
            🌍 Save the Planet
          </div>
          <div className="absolute top-60 left-32 animate-float-delayed-2 text-white/25 text-xs">
            ✨ Second-hand First
          </div>
          <div className="absolute bottom-40 right-12 animate-float text-white/30 text-sm">
            💚 Eco-Friendly
          </div>
          <div className="absolute top-80 right-32 animate-float-slow text-white/20 text-xs">
            🔄 Circular Economy
          </div>
        </div>

        <div className="relative z-10 flex flex-col justify-center p-12 text-white animate-fade-in">
          {/* Glassmorphic logo container */}
          <div className="flex items-center space-x-3 mb-8 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-floating w-fit">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-3xl font-bold drop-shadow-lg">EcoFinds</span>
          </div>
          
          {/* Glassmorphic content container */}
          <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-floating">
            <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
              Discover Sustainable Second-Hand Treasures
            </h1>
            <p className="text-xl opacity-90 mb-8 drop-shadow-sm">
              Join our community of eco-conscious shoppers and sellers. 
              Give pre-loved items a new life while reducing environmental impact.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                <span>Verified Sellers</span>
              </div>
              <div className="flex items-center space-x-2 p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center space-x-2 p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                <span>Eco-Friendly</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-muted/20 animate-slide-in-right">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-success rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="text-gradient-eco text-2xl font-bold">EcoFinds</span>
            </div>
            <p className="text-muted-foreground">Sustainable Second-Hand Marketplace</p>
          </div>

          <Card className="card-eco animate-scale-in backdrop-blur-lg bg-white/10 border-white/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                {isLogin ? "Welcome Back" : "Create Account"}
              </CardTitle>
              <CardDescription>
                {isLogin 
                  ? "Sign in to your account to continue" 
                  : "Join our sustainable marketplace community"
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required={!isLogin}
                      className="mt-1"
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>

                {!isLogin && (
                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required={!isLogin}
                      className="mt-1"
                    />
                  </div>
                )}

                <Button 
                  type="submit" 
                  variant="eco" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    isLogin ? "Sign In" : "Create Account"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <span className="text-sm text-muted-foreground">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                </span>
                <Button
                  variant="link"
                  className="ml-1 p-0 text-primary"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? "Sign up" : "Sign in"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Auth;