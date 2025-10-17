import { Card } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface LinkCardProps {
  title?: any;
  description?: any;
  url?: any;
  icon?: any;
  featured?: any;
}

export function LinkCard({
  title,
  description,
  url,
  icon,
  featured,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      <Card
        className={cn(
          "p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10",
          "border-border hover:border-primary/50 bg-card",
          featured && "border-primary/30 bg-primary/5"
        )}
      >
        <div className="flex items-start gap-4">
          {icon && (
            <div className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
              {icon}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors leading-tight text-balance">
                {title}
              </h3>
              <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              {description}
            </p>
          </div>
        </div>

        {featured && (
          <div className="mt-4 pt-4 border-t border-primary/20">
            <span className="text-xs font-medium text-primary uppercase tracking-wider">
              ⚡ Destaque
            </span>
          </div>
        )}
      </Card>
    </a>
  );
}
