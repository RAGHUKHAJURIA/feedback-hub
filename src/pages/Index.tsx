import { FeedbackForm } from "@/components/FeedbackForm";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-in zoom-in duration-1000">
            We Value Your Feedback
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Help us improve by sharing your thoughts and suggestions
          </p>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          <FeedbackForm />
        </div>

        <div className="text-center animate-in fade-in duration-700 delay-300">
          <Link to="/admin">
            <Button variant="outline" className="gap-2">
              <Shield className="h-4 w-4" />
              Admin Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
