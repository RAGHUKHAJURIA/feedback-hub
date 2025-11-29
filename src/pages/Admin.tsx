import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Mail, MessageSquare, User, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

interface Feedback {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

const Admin = () => {
  const { data: feedback, isLoading } = useQuery({
    queryKey: ["feedback"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Feedback[];
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Form
            </Button>
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Feedback Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            View all submitted feedback entries
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-4 bg-muted rounded w-1/4 mb-3"></div>
                <div className="h-3 bg-muted rounded w-1/3 mb-4"></div>
                <div className="h-16 bg-muted rounded"></div>
              </Card>
            ))}
          </div>
        ) : feedback && feedback.length > 0 ? (
          <div className="space-y-4">
            {feedback.map((item) => (
              <Card
                key={item.id}
                className="p-6 hover:shadow-lg transition-all duration-300 border-border/50 backdrop-blur-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-primary" />
                        <span className="font-semibold">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        <span>{item.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(item.created_at), "MMM dd, yyyy 'at' h:mm a")}</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-border/50">
                    <div className="flex items-start gap-2">
                      <MessageSquare className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                      <p className="text-foreground leading-relaxed">{item.message}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No feedback yet</p>
            <p className="text-sm text-muted-foreground mt-2">
              Feedback submissions will appear here
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Admin;
