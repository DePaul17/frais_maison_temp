import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  title: string;
  image: string;
  description: string;
  price?: string;
  badge?: string;
  compact?: boolean;
}

const ProductCard = ({ title, image, description, price, badge, compact }: ProductCardProps) => {
  return (
    <Card
      className={`overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 bg-gradient-card border-border ${
        compact ? "hover:scale-[1.01]" : "hover:scale-105"
      }`}
    >
      <div className={compact ? "relative h-48" : "relative h-64"}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        {badge && (
          <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground shadow-md">
            {badge}
          </Badge>
        )}
      </div>
      <CardContent className={compact ? "p-5 space-y-2" : "p-6 space-y-3"}>
        <h3 className="text-2xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        {price && <p className="text-lg font-semibold text-primary">{price}</p>}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
