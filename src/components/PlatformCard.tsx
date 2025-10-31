import { useState } from "react";
import { MoreVertical, Link as LinkIcon, Trash2, Edit } from "lucide-react";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";

interface PlatformCardProps {
  id: string;
  name: string;
  users: string;
  usersInBillions: number;
  logo: string;
  rank: number;
  maxUsers: number;
  isCustom?: boolean;
  onDelete?: (id: string) => void;
  onEdit?: (id: string, updates: any) => void;
}

export const PlatformCard = ({ id, name, users, usersInBillions, logo, rank, maxUsers, isCustom, onDelete, onEdit }: PlatformCardProps) => {
  const { t } = useLanguage();
  const [urlDialogOpen, setUrlDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [tempUrl, setTempUrl] = useState("");
  const [editName, setEditName] = useState(name);
  const [editUsers, setEditUsers] = useState(users);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Load saved URL from localStorage on mount
  const [savedUrl, setSavedUrl] = useState(() => {
    const stored = localStorage.getItem(`platform-url-${name}`);
    return stored || "";
  });

  const handleSaveUrl = () => {
    setSavedUrl(tempUrl);
    localStorage.setItem(`platform-url-${name}`, tempUrl);
    setUrlDialogOpen(false);
  };

  const handleCardClick = () => {
    if (savedUrl) {
      window.open(savedUrl.startsWith('http') ? savedUrl : `https://${savedUrl}`, '_blank');
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      const usersNum = parseFloat(editUsers.replace(/[^0-9.]/g, '')) || 0.001;
      const suffix = editUsers.includes('B') ? 'B' : 'M';
      const usersInBillions = suffix === 'B' ? usersNum : usersNum / 1000;
      
      onEdit(id, {
        name: editName,
        users: editUsers,
        usersInBillions
      });
    }
    setEditDialogOpen(false);
  };

  const percentage = (usersInBillions / maxUsers) * 100;

  return (
    <>
      <div 
        ref={setNodeRef} 
        style={style}
        className="group relative overflow-hidden rounded-2xl bg-card hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 animate-scale-in border border-border/50 cursor-pointer"
        onClick={handleCardClick}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4" {...attributes} {...listeners}>
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img src={logo} alt={name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                  {name}
                </h3>
                <p className="text-sm text-muted-foreground">{t("rank")} #{rank}</p>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full hover:bg-accent/10 hover:text-accent transition-colors"
                >
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-popover border-border">
                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setUrlDialogOpen(true); }} className="cursor-pointer">
                  <LinkIcon className="mr-2 h-4 w-4" />
                  {t("setCustomUrl")}
                </DropdownMenuItem>
                {isCustom && (
                  <>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setEditDialogOpen(true); }} className="cursor-pointer">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Platform
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete?.(id); }} className="cursor-pointer text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Platform
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                {users}
              </span>
              <span className="text-sm text-muted-foreground">{t("monthlyUsers")}</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("globalReach")}</span>
                <span className="font-semibold text-primary">{percentage.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-primary transition-all duration-1000 ease-out"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            {savedUrl && (
              <div className="pt-2 flex items-center gap-2 text-sm text-accent">
                <LinkIcon className="h-4 w-4" />
                <span className="truncate">{t("customUrlSet")}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={urlDialogOpen} onOpenChange={setUrlDialogOpen}>
        <DialogContent className="bg-card" onClick={(e) => e.stopPropagation()}>
          <DialogHeader>
            <DialogTitle>{t("setUrlFor")} {name}</DialogTitle>
            <DialogDescription>
              {t("enterUrl")} {name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="url">{t("urlLabel")}</Label>
              <Input
                id="url"
                placeholder={t("urlPlaceholder")}
                value={tempUrl}
                onChange={(e) => setTempUrl(e.target.value)}
                className="bg-background"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUrlDialogOpen(false)}>
              {t("cancel")}
            </Button>
            <Button onClick={handleSaveUrl} className="bg-gradient-primary">
              {t("saveUrl")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="bg-card" onClick={(e) => e.stopPropagation()}>
          <DialogHeader>
            <DialogTitle>Edit Platform</DialogTitle>
            <DialogDescription>
              Update the platform details
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Platform Name</Label>
              <Input
                id="edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-users">Users (e.g., 1.5B or 500M)</Label>
              <Input
                id="edit-users"
                value={editUsers}
                onChange={(e) => setEditUsers(e.target.value)}
                className="bg-background"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEdit} className="bg-gradient-primary">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
