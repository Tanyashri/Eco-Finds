import React, { useState } from "react";
import { Header } from "@/components/common/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Upload, Camera, DollarSign, Package, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const categories = [
  "Fashion & Clothing",
  "Home & Garden", 
  "Electronics",
  "Photography",
  "Books & Media",
  "Music & Instruments",
  "Baby & Kids",
  "Sports & Fitness",
  "Automotive"
];

const conditions = [
  { value: "new", label: "Like New", description: "Barely used, no signs of wear" },
  { value: "excellent", label: "Excellent", description: "Minimal signs of wear" },
  { value: "good", label: "Good", description: "Some wear but fully functional" },
  { value: "fair", label: "Fair", description: "Noticeable wear but works well" }
];

export const Sell = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    condition: "",
    price: "",
    images: [] as string[]
  });
  const { toast } = useToast();

  const steps = [
    { number: 1, title: "Item Details", icon: Package },
    { number: 2, title: "Photos", icon: Camera },
    { number: 3, title: "Pricing", icon: DollarSign },
    { number: 4, title: "Review", icon: CheckCircle }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Listing Created!",
      description: "Your item has been successfully listed on EcoFinds."
    });
    // Reset form or redirect
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold text-gradient-eco mb-4">
              Sell Your Item
            </h1>
            <p className="text-muted-foreground text-lg">
              Give your pre-loved items a new life and earn money
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.number;
                const isCompleted = currentStep > step.number;
                
                return (
                  <div key={step.number} className="flex items-center">
                    <div className={`
                      flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300
                      ${isActive ? 'bg-primary border-primary text-primary-foreground animate-bounce-gentle' :
                        isCompleted ? 'bg-success border-success text-white' :
                        'bg-muted border-border text-muted-foreground'
                      }
                    `}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="ml-3 hidden sm:block">
                      <p className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                        {step.title}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`
                        w-16 h-0.5 mx-4 transition-colors duration-300
                        ${isCompleted ? 'bg-success' : 'bg-border'}
                      `} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Content */}
          <Card className="card-eco animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {React.createElement(steps[currentStep - 1].icon, { className: "h-5 w-5 text-primary" })}
                Step {currentStep}: {steps[currentStep - 1].title}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && "Tell us about your item"}
                {currentStep === 2 && "Add photos to showcase your item"}
                {currentStep === 3 && "Set your price"}
                {currentStep === 4 && "Review your listing"}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Step 1: Item Details */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <Label htmlFor="title">Item Title *</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Vintage Leather Jacket, iPhone 12, etc."
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="condition">Condition *</Label>
                    <Select value={formData.condition} onValueChange={(value) => setFormData(prev => ({ ...prev, condition: value }))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        {conditions.map((condition) => (
                          <SelectItem key={condition.value} value={condition.value}>
                            <div>
                              <div className="font-medium">{condition.label}</div>
                              <div className="text-sm text-muted-foreground">{condition.description}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your item's condition, features, and why someone would love it..."
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="mt-1 min-h-[120px] resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Photos */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4 animate-float-gentle" />
                    <h3 className="text-lg font-medium mb-2">Upload Photos</h3>
                    <p className="text-muted-foreground mb-4">
                      Add up to 8 photos. First photo will be your main image.
                    </p>
                    <Button variant="outline">
                      Choose Files
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted/20 hover:bg-muted/40 transition-colors">
                        <Camera className="h-8 w-8 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Pricing */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <Label htmlFor="price">Price *</Label>
                    <div className="relative mt-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="price"
                        type="number"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <Card className="border-primary/20 bg-primary/5">
                    <CardContent className="p-4">
                      <h3 className="font-medium text-primary mb-2">Pricing Tips</h3>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Research similar items to set a competitive price</li>
                        <li>• Consider the item's age and condition</li>
                        <li>• Factor in any accessories or extras included</li>
                        <li>• Be open to reasonable offers</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Step 4: Review */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium text-primary mb-2">Listing Preview</h3>
                      <div className="border border-border rounded-lg p-4 bg-muted/20">
                        <h4 className="font-medium text-lg mb-2">{formData.title || "Item Title"}</h4>
                        <div className="flex gap-2 mb-3">
                          <Badge variant="secondary">{formData.category || "Category"}</Badge>
                          <Badge variant="outline">{formData.condition || "Condition"}</Badge>
                        </div>
                        <p className="text-muted-foreground text-sm mb-3">
                          {formData.description || "Item description will appear here..."}
                        </p>
                        <p className="text-2xl font-bold text-primary">
                          ${formData.price || "0.00"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  Back
                </Button>
                
                <Button
                  variant="eco"
                  onClick={currentStep === 4 ? handleSubmit : handleNext}
                  className="animate-bounce-gentle"
                >
                  {currentStep === 4 ? "Create Listing" : "Next"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Sell;