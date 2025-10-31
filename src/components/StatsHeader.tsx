import { Users, TrendingUp, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const StatsHeader = () => {
  const { t } = useLanguage();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{t("totalPlatforms")}</p>
            <p className="text-2xl font-bold text-card-foreground">14</p>
          </div>
        </div>
      </div>

      <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{t("totalUsers")}</p>
            <p className="text-2xl font-bold text-card-foreground">15.9B+</p>
          </div>
        </div>
      </div>

      <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{t("topPlatform")}</p>
            <p className="text-2xl font-bold text-card-foreground">Facebook</p>
          </div>
        </div>
      </div>
    </div>
  );
};
