import { Menu, ShoppingBasket, User, LogOut, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ShoppingBasket className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Maison ADED</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/" ? "text-primary" : ""
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/produits"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/produits" ? "text-primary" : ""
              }`}
            >
              Produits
            </Link>
            <Link
              to="/notre-histoire"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/notre-histoire" ? "text-primary" : ""
              }`}
            >
              Notre Histoire
            </Link>
            <Link
              to="/contact"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/contact" ? "text-primary" : ""
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user?.firstname?.[0]?.toUpperCase()}
                        {user?.lastname?.[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">
                      {user?.firstname} {user?.lastname}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user?.firstname} {user?.lastname}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/mon-compte" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      Mon compte
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Se déconnecter
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link to="/connexion">
                  <Button variant="ghost" className="flex items-center gap-2">
                    <LogIn className="h-4 w-4" />
                    Connexion
                  </Button>
                </Link>
                <Link to="/inscription">
                  <Button className="bg-gradient-primary hover:opacity-90 transition-opacity flex items-center gap-2">
                    <UserPlus className="h-4 w-4" />
                    Inscription
                  </Button>
                </Link>
              </>
            )}
            <Link to="/contact">
              <Button className="bg-gradient-primary hover:opacity-90 transition-opacity">
                Nous Contacter
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-3 border-t border-border mt-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/" ? "text-primary" : ""
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/produits"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/produits" ? "text-primary" : ""
              }`}
            >
              Produits
            </Link>
            <Link
              to="/notre-histoire"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/notre-histoire" ? "text-primary" : ""
              }`}
            >
              Notre Histoire
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/contact" ? "text-primary" : ""
              }`}
            >
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <div className="border-t border-border pt-3 mt-3">
                  <div className="flex items-center gap-2 px-2 py-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user?.firstname?.[0]?.toUpperCase()}
                        {user?.lastname?.[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {user?.firstname} {user?.lastname}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {user?.email}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/mon-compte"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
                >
                  Mon compte
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="text-destructive hover:text-destructive/80 transition-colors font-medium text-left py-2 flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Se déconnecter
                </button>
              </>
            ) : (
              <>
                <div className="border-t border-border pt-3 mt-3 flex flex-col gap-2">
                  <Link
                    to="/connexion"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-foreground hover:text-primary transition-colors font-medium text-left py-2 flex items-center gap-2"
                  >
                    <LogIn className="h-4 w-4" />
                    Connexion
                  </Link>
                  <Link
                    to="/inscription"
                    onClick={() => setIsMenuOpen(false)}
                    className="bg-gradient-primary hover:opacity-90 transition-opacity text-white font-medium text-left py-2 px-4 rounded-md flex items-center gap-2"
                  >
                    <UserPlus className="h-4 w-4" />
                    Inscription
                  </Link>
                </div>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
