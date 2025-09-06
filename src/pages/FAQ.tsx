import { useState } from "react";
import { Header } from "@/components/common/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, MessageCircle, Mail } from "lucide-react";

const faqData = [
  {
    question: "How does EcoFinds ensure product quality?",
    answer: "All sellers go through a verification process, and we encourage detailed photos and honest descriptions. Our community rating system helps buyers make informed decisions."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and secure bank transfers. All transactions are protected by our buyer protection policy."
  },
  {
    question: "How do I return an item?",
    answer: "Returns are handled between buyers and sellers. We recommend checking the seller's return policy before purchasing. Our support team can help mediate any disputes."
  },
  {
    question: "Are there any fees for selling?",
    answer: "Basic listings are free! We only charge a small commission (5%) when your item sells successfully. This helps us maintain the platform and support our community."
  },
  {
    question: "How do I verify if an item is authentic?",
    answer: "We provide authenticity guidelines and encourage sellers to provide proof of purchase. For high-value items, consider meeting in person or using our recommended verification services."
  },
  {
    question: "Can I negotiate prices with sellers?",
    answer: "Yes! Many sellers are open to reasonable offers. Use our messaging system to communicate directly with sellers about pricing and other details."
  }
];

export const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-eco py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-gradient-eco mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find answers to common questions about our sustainable marketplace
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqData.map((item, index) => (
            <Card 
              key={index} 
              className="card-eco-hover animate-fade-in" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader 
                className="cursor-pointer hover:bg-muted/20 transition-colors rounded-t-2xl"
                onClick={() => toggleItem(index)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="text-left text-lg">
                    {item.question}
                  </CardTitle>
                  {openItems.includes(index) ? (
                    <ChevronUp className="h-5 w-5 text-primary animate-bounce-gentle" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>
              
              {openItems.includes(index) && (
                <CardContent className="animate-fade-in border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Card className="card-eco max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Still have questions?
              </CardTitle>
              <CardDescription>
                Our support team is here to help you with any questions
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4 justify-center">
              <Button variant="eco" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contact Support
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Live Chat
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default FAQ;