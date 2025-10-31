import { useState, useEffect } from "react";
import { PlatformCard } from "@/components/PlatformCard";
import { StatsHeader } from "@/components/StatsHeader";
import { Footer } from "@/components/Footer";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

import facebookLogo from "@/assets/facebook.png";
import youtubeLogo from "@/assets/youtube.png";
import whatsappLogo from "@/assets/whatsapp.jpg";
import instagramLogo from "@/assets/instagram.jpg";
import tiktokLogo from "@/assets/tiktok.png";
import snapchatLogo from "@/assets/snapchat.png";
import xLogo from "@/assets/x.png";
import pinterestLogo from "@/assets/pinterest.png";
import discordLogo from "@/assets/discord.png";
import twitchLogo from "@/assets/twitch.png";

const defaultPlatforms = [
  { id: "facebook", name: "Facebook", users: "3.07B", usersInBillions: 3.07, logo: facebookLogo, isCustom: false },
  { id: "youtube", name: "YouTube", users: "2.58B", usersInBillions: 2.58, logo: youtubeLogo, isCustom: false },
  { id: "whatsapp", name: "WhatsApp", users: "3.00B", usersInBillions: 3.00, logo: whatsappLogo, isCustom: false },
  { id: "instagram", name: "Instagram", users: "3.00B", usersInBillions: 3.00, logo: instagramLogo, isCustom: false },
  { id: "tiktok", name: "TikTok", users: "1.99B", usersInBillions: 1.99, logo: tiktokLogo, isCustom: false },
  { id: "wechat", name: "WeChat", users: "1.41B", usersInBillions: 1.41, logo: "https://upload.wikimedia.org/wikipedia/commons/1/1e/WeChat_logo.svg", isCustom: false },
  { id: "telegram", name: "Telegram", users: "1.00B", usersInBillions: 1.00, logo: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg", isCustom: false },
  { id: "messenger", name: "Facebook Messenger", users: "942M", usersInBillions: 0.942, logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg", isCustom: false },
  { id: "snapchat", name: "Snapchat", users: "932M", usersInBillions: 0.932, logo: snapchatLogo, isCustom: false },
  { id: "reddit", name: "Reddit", users: "765M", usersInBillions: 0.765, logo: "https://upload.wikimedia.org/wikipedia/commons/5/58/Reddit_logo_new.svg", isCustom: false },
  { id: "pinterest", name: "Pinterest", users: "578M", usersInBillions: 0.578, logo: pinterestLogo, isCustom: false },
  { id: "x", name: "X (Twitter)", users: "557M", usersInBillions: 0.557, logo: xLogo, isCustom: false },
  { id: "discord", name: "Discord", users: "259M", usersInBillions: 0.259, logo: discordLogo, isCustom: false },
  { id: "twitch", name: "Twitch", users: "240M", usersInBillions: 0.240, logo: twitchLogo, isCustom: false },
];

const Index = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [platforms, setPlatforms] = useState(() => {
    const savedCustom = localStorage.getItem("custom-platforms");
    const savedOrder = localStorage.getItem("platforms-order");
    const customPlatforms = savedCustom ? JSON.parse(savedCustom) : [];
    const allPlatforms = [...defaultPlatforms, ...customPlatforms];
    
    if (savedOrder) {
      const orderIds = JSON.parse(savedOrder);
      return orderIds.map((id: string) => allPlatforms.find(p => p.id === id)).filter(Boolean);
    }
    
    return allPlatforms.sort((a, b) => b.usersInBillions - a.usersInBillions);
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newPlatformName, setNewPlatformName] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    const customPlatforms = platforms.filter(p => p.isCustom);
    localStorage.setItem("custom-platforms", JSON.stringify(customPlatforms));
    localStorage.setItem("platforms-order", JSON.stringify(platforms.map(p => p.id)));
  }, [platforms]);

  const handleAddPlatform = () => {
    if (!newPlatformName.trim()) return;
    
    const newPlatform = {
      id: `custom-${Date.now()}`,
      name: newPlatformName,
      users: "1M",
      usersInBillions: 0.001,
      logo: "https://via.placeholder.com/64?text=" + encodeURIComponent(newPlatformName.substring(0, 2)),
      isCustom: true
    };
    
    setPlatforms([...platforms, newPlatform]);
    setNewPlatformName("");
    setDialogOpen(false);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setPlatforms((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleDeletePlatform = (id: string) => {
    setPlatforms(platforms.filter(p => p.id !== id));
  };

  const handleEditPlatform = (id: string, updates: any) => {
    setPlatforms(platforms.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const maxUsers = Math.max(...platforms.map(p => p.usersInBillions));

  const filteredPlatforms = platforms.filter(platform =>
    platform.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-primary py-20 mb-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJWMGgydjMwem0wIDMwdi0yaC0ydjJoMnptMC0zMGgtMnYzMGgyVjMweiIvPjwvZz48L2c+PC9zdmc+')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="absolute top-4 right-4">
            <LanguageToggle />
          </div>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-scale-in">
              {t("title")}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              {t("subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-20">
        <StatsHeader />

        {/* Search Bar and Add Button */}
        <div className="mb-8 flex gap-4 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder={t("searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 bg-card border-border/50 rounded-xl"
            />
          </div>
          <Button
            onClick={() => setDialogOpen(true)}
            className="h-12 px-6 bg-gradient-primary"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Platform
          </Button>
        </div>

        {/* Platform Grid */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={filteredPlatforms.map(p => p.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlatforms.map((platform, index) => (
                <PlatformCard
                  key={platform.id}
                  id={platform.id}
                  name={platform.name}
                  users={platform.users}
                  usersInBillions={platform.usersInBillions}
                  logo={platform.logo}
                  rank={index + 1}
                  maxUsers={maxUsers}
                  isCustom={platform.isCustom}
                  onDelete={handleDeletePlatform}
                  onEdit={handleEditPlatform}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {filteredPlatforms.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              {t("noResults")} "{searchTerm}"
            </p>
          </div>
        )}
      </div>
      
      <Footer />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle>Add New Platform</DialogTitle>
            <DialogDescription>
              Enter the platform name. Other details will use placeholder data.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="platform-name">Platform Name</Label>
              <Input
                id="platform-name"
                placeholder="e.g., LinkedIn"
                value={newPlatformName}
                onChange={(e) => setNewPlatformName(e.target.value)}
                className="bg-background"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddPlatform} className="bg-gradient-primary">
              Add Platform
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
