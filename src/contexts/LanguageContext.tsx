import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "es";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Hero
    title: "Social Media Universe",
    subtitle: "Explore and compare the world's most popular social platforms by active users",
    
    // Stats
    totalPlatforms: "Total Platforms",
    totalUsers: "Total Users",
    topPlatform: "Top Platform",
    
    // Search
    searchPlaceholder: "Search platforms...",
    noResults: "No platforms found matching",
    
    // Card
    rank: "Rank",
    monthlyUsers: "monthly users",
    globalReach: "Global Reach",
    customUrlSet: "Custom URL set",
    
    // Menu
    setCustomUrl: "Set Custom URL",
    visitPlatform: "Visit Platform",
    
    // Dialog
    setUrlFor: "Set Custom URL for",
    enterUrl: "Enter your profile or page URL for",
    urlLabel: "URL",
    urlPlaceholder: "https://...",
    cancel: "Cancel",
    saveUrl: "Save URL",
  },
  es: {
    // Hero
    title: "Universo de Redes Sociales",
    subtitle: "Explora y compara las plataformas sociales más populares del mundo por usuarios activos",
    
    // Stats
    totalPlatforms: "Total de Plataformas",
    totalUsers: "Total de Usuarios",
    topPlatform: "Plataforma Principal",
    
    // Search
    searchPlaceholder: "Buscar plataformas...",
    noResults: "No se encontraron plataformas que coincidan con",
    
    // Card
    rank: "Rango",
    monthlyUsers: "usuarios mensuales",
    globalReach: "Alcance Global",
    customUrlSet: "URL personalizada establecida",
    
    // Menu
    setCustomUrl: "Establecer URL Personalizada",
    visitPlatform: "Visitar Plataforma",
    
    // Dialog
    setUrlFor: "Establecer URL personalizada para",
    enterUrl: "Ingresa tu URL de perfil o página para",
    urlLabel: "URL",
    urlPlaceholder: "https://...",
    cancel: "Cancelar",
    saveUrl: "Guardar URL",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
