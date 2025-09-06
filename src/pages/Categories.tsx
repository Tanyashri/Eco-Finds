import { useState } from "react";
import { Header } from "@/components/common/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Shirt, Home, Laptop, Camera, Book, Music, Baby, Dumbbell, Car } from "lucide-react";

const categories = [
  {
    name: "Fashion & Clothing",
    icon: Shirt,
    count: 2847,
    description: "Pre-loved fashion for every style",
    color: "bg-pink-500/10 text-pink-700 border-pink-200"
  },
  {
    name: "Home & Garden",
    icon: Home,
    count: 1923,
    description: "Furniture, decor, and garden essentials",
    color: "bg-green-500/10 text-green-700 border-green-200"
  },
  {
    name: "Electronics",
    icon: Laptop,
    count: 1456,
    description: "Tech gadgets and electronics",
    color: "bg-blue-500/10 text-blue-700 border-blue-200"
  },
  {
    name: "Photography",
    icon: Camera,
    count: 892,
    description: "Cameras, lenses, and accessories",
    color: "bg-purple-500/10 text-purple-700 border-purple-200"
  },
  {
    name: "Books & Media",
    icon: Book,
    count: 3241,
    description: "Books, movies, and educational materials",
    color: "bg-orange-500/10 text-orange-700 border-orange-200"
  },
  {
    name: "Music & Instruments",
    icon: Music,
    count: 634,
    description: "Instruments, vinyl, and audio equipment",
    color: "bg-indigo-500/10 text-indigo-700 border-indigo-200"
  },
  {
    name: "Baby & Kids",
    icon: Baby,
    count: 1789,
    description: "Children's items and toys",
    color: "bg-yellow-500/10 text-yellow-700 border-yellow-200"
  },
  {
    name: "Sports & Fitness",
    icon: Dumbbell,
    count: 1056,
    description: "Sports equipment and fitness gear",
    color: "bg-red-500/10 text-red-700 border-red-200"
  },
  {
    name: "Automotive",
    icon: Car,
    count: 723,
    description: "Car parts and accessories",
    color: "bg-gray-500/10 text-gray-700 border-gray-200"
  }
];

export const Categories = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-gradient-eco mb-4">
            Browse Categories
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Discover amazing pre-loved items across all categories
          </p>
          
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 input-eco"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.name}
                className="card-eco-hover group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors animate-float-gentle">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {category.name}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="text-center">
                  <Badge 
                    variant="secondary" 
                    className={`${category.color} group-hover:scale-105 transition-transform`}
                  >
                    {category.count.toLocaleString()} items
                  </Badge>
                  
                  <Button 
                    variant="ghost" 
                    className="w-full mt-4 group-hover:bg-primary/10 transition-colors"
                  >
                    Browse Category
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No categories found matching "{searchTerm}"
            </p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => setSearchTerm("")}
            >
              Clear Search
            </Button>
          </div>
        )}

        <div className="text-center mt-16">
          <Card className="card-eco max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Can't find what you're looking for?</CardTitle>
              <CardDescription>
                Browse all items or post a request for specific items
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4 justify-center">
              <Button variant="eco">
                Browse All Items
              </Button>
              <Button variant="outline">
                Post a Request
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Categories;