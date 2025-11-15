import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ParadoxDetail from "@/pages/ParadoxDetail";
import Category from "@/pages/Category";
import Register from "@/pages/auth/Register";
import Login from "@/pages/auth/Login";
import Dashboard from "@/pages/Dashboard";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import About from "@/pages/About";
import Blog from "@/pages/Blog";

function Router() {
  return (
    <Switch>
      {/* Main Routes */}
      <Route path="/" component={Home} />
      <Route path="/paradox/:slug" component={ParadoxDetail} />
      <Route path="/category/:slug" component={Category} />
      <Route path="/about" component={About} />
      <Route path="/blog" component={Blog} />
      
      {/* Auth Routes */}
      <Route path="/auth/register" component={Register} />
      <Route path="/auth/login" component={Login} />
      
      {/* User Dashboard */}
      <Route path="/dashboard" component={Dashboard} />
      
      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminDashboard} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
