import React, { createContext, useContext, useState, useCallback } from 'react';

// Shop item types
export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  preview?: string;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface AvatarFrame extends ShopItem {
  type: 'frame';
  borderColor: string;
  borderWidth: string;
  hasGlow?: boolean;
  glowColor?: string;
}

export interface ProfileTheme extends ShopItem {
  type: 'theme';
  themeColors: {
    bg: string;
    cardBg: string;
    accent: string;
    text: string;
  };
}

export interface ProfileTitle extends ShopItem {
  type: 'title';
  displayName: string;
  prefix?: string;
}

export interface BadgeItem extends ShopItem {
  type: 'badge';
  icon: string;
  position: 'left' | 'right';
}

export interface ProfileEffect extends ShopItem {
  type: 'effect';
  effectClass: string;
}

// Shop data
export const avatarFrames: AvatarFrame[] = [
  {
    id: 'frame-basic',
    name: 'Basic Black',
    description: 'Simple black border',
    price: 0,
    icon: '⬛',
    type: 'frame',
    borderColor: '#000000',
    borderWidth: '3px',
    rarity: 'common',
  },
  {
    id: 'frame-gold',
    name: 'Gold Frame',
    description: 'Elegant gold border',
    price: 500,
    icon: '🥇',
    type: 'frame',
    borderColor: '#FFD700',
    borderWidth: '4px',
    rarity: 'rare',
  },
  {
    id: 'frame-silver',
    name: 'Silver Frame',
    description: 'Clean silver border',
    price: 350,
    icon: '🥈',
    type: 'frame',
    borderColor: '#C0C0C0',
    borderWidth: '4px',
    rarity: 'common',
  },
  {
    id: 'frame-glowing-blue',
    name: 'Glowing Blue',
    description: 'Blue glow effect',
    price: 750,
    icon: '✨',
    type: 'frame',
    borderColor: '#3B82F6',
    borderWidth: '3px',
    hasGlow: true,
    glowColor: 'rgba(59, 130, 246, 0.5)',
    rarity: 'rare',
  },
  {
    id: 'frame-diamond',
    name: 'Diamond Edge',
    description: 'Diamond-like edges',
    price: 1000,
    icon: '💎',
    type: 'frame',
    borderColor: '#00D4FF',
    borderWidth: '2px',
    hasGlow: true,
    glowColor: 'rgba(0, 212, 255, 0.6)',
    rarity: 'epic',
  },
  {
    id: 'frame-rainbow',
    name: 'Rainbow',
    description: 'Colorful gradient frame',
    price: 1200,
    icon: '🌈',
    type: 'frame',
    borderColor: 'transparent',
    borderWidth: '4px',
    hasGlow: true,
    glowColor: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4, #FFEAA7)',
    rarity: 'legendary',
  },
];

export const profileThemes: ProfileTheme[] = [
  {
    id: 'theme-default',
    name: 'Default',
    description: 'Classic white theme',
    price: 0,
    icon: '⚪',
    type: 'theme',
    themeColors: {
      bg: '#ffffff',
      cardBg: '#ffffff',
      accent: '#e0ebff',
      text: '#000000',
    },
    rarity: 'common',
  },
  {
    id: 'theme-dark',
    name: 'Dark Mode',
    description: 'Dark elegant theme',
    price: 300,
    icon: '🌙',
    type: 'theme',
    themeColors: {
      bg: '#1a1a1a',
      cardBg: '#2a2a2a',
      accent: '#3b82f6',
      text: '#ffffff',
    },
    rarity: 'common',
  },
  {
    id: 'theme-ocean',
    name: 'Ocean Blue',
    description: 'Blue accent theme',
    price: 300,
    icon: '🌊',
    type: 'theme',
    themeColors: {
      bg: '#f0f9ff',
      cardBg: '#ffffff',
      accent: '#0ea5e9',
      text: '#0c4a6e',
    },
    rarity: 'common',
  },
  {
    id: 'theme-forest',
    name: 'Forest Green',
    description: 'Green accent theme',
    price: 300,
    icon: '🌲',
    type: 'theme',
    themeColors: {
      bg: '#f0fdf4',
      cardBg: '#ffffff',
      accent: '#22c55e',
      text: '#14532d',
    },
    rarity: 'common',
  },
  {
    id: 'theme-sunset',
    name: 'Sunset Gradient',
    description: 'Warm gradient theme',
    price: 500,
    icon: '🌅',
    type: 'theme',
    themeColors: {
      bg: '#fff7ed',
      cardBg: '#ffffff',
      accent: '#f97316',
      text: '#7c2d12',
    },
    rarity: 'rare',
  },
  {
    id: 'theme-midnight',
    name: 'Midnight',
    description: 'Deep dark blue theme',
    price: 600,
    icon: '🌌',
    type: 'theme',
    themeColors: {
      bg: '#0f172a',
      cardBg: '#1e293b',
      accent: '#6366f1',
      text: '#e2e8f0',
    },
    rarity: 'epic',
  },
];

export const profileTitles: ProfileTitle[] = [
  {
    id: 'title-student',
    name: 'Student',
    description: 'Default title',
    price: 0,
    icon: '📚',
    type: 'title',
    displayName: 'Student',
    rarity: 'common',
  },
  {
    id: 'title-scholar',
    name: 'Scholar',
    description: 'Academic achiever',
    price: 200,
    icon: '🎓',
    type: 'title',
    displayName: 'Scholar',
    prefix: '⭐',
    rarity: 'common',
  },
  {
    id: 'title-master',
    name: 'Master',
    description: 'Study master',
    price: 500,
    icon: '🏆',
    type: 'title',
    displayName: 'Master',
    prefix: '👑',
    rarity: 'rare',
  },
  {
    id: 'title-legend',
    name: 'Legend',
    description: 'Top performer',
    price: 800,
    icon: '🌟',
    type: 'title',
    displayName: 'Legend',
    prefix: '⚡',
    rarity: 'epic',
  },
  {
    id: 'title-pro',
    name: 'Pro',
    description: 'Professional student',
    price: 1000,
    icon: '💼',
    type: 'title',
    displayName: 'Pro',
    prefix: '🎯',
    rarity: 'epic',
  },
  {
    id: 'title-elite',
    name: 'Elite',
    description: 'Elite achiever',
    price: 1500,
    icon: '🏅',
    type: 'title',
    displayName: 'Elite',
    prefix: '💎',
    rarity: 'legendary',
  },
];

export const badgeItems: BadgeItem[] = [
  {
    id: 'badge-early-bird',
    name: 'Early Bird',
    description: 'Morning study enthusiast',
    price: 150,
    icon: '🌅',
    type: 'badge',
    position: 'left',
    rarity: 'common',
  },
  {
    id: 'badge-night-owl',
    name: 'Night Owl',
    description: 'Night study enthusiast',
    price: 150,
    icon: '🦉',
    type: 'badge',
    position: 'left',
    rarity: 'common',
  },
  {
    id: 'badge-streak-master',
    name: 'Streak Master',
    description: 'High streak achiever',
    price: 300,
    icon: '🔥',
    type: 'badge',
    position: 'right',
    rarity: 'rare',
  },
  {
    id: 'badge-note-sharer',
    name: 'Note Sharer',
    description: 'Active notes contributor',
    price: 200,
    icon: '📝',
    type: 'badge',
    position: 'left',
    rarity: 'common',
  },
  {
    id: 'badge-team-player',
    name: 'Team Player',
    description: 'Group study participant',
    price: 250,
    icon: '👥',
    type: 'badge',
    position: 'left',
    rarity: 'common',
  },
  {
    id: 'badge-champion',
    name: 'Champion',
    description: 'Leaderboard winner',
    price: 500,
    icon: '🏆',
    type: 'badge',
    position: 'right',
    rarity: 'epic',
  },
];

export const profileEffects: ProfileEffect[] = [
  {
    id: 'effect-none',
    name: 'None',
    description: 'No special effects',
    price: 0,
    icon: '❌',
    type: 'effect',
    effectClass: '',
    rarity: 'common',
  },
  {
    id: 'effect-sparkles',
    name: 'Sparkles',
    description: 'Subtle sparkle effect',
    price: 400,
    icon: '✨',
    type: 'effect',
    effectClass: 'sparkles',
    rarity: 'rare',
  },
  {
    id: 'effect-glow',
    name: 'Glow',
    description: 'Soft ambient glow',
    price: 600,
    icon: '🌟',
    type: 'effect',
    effectClass: 'glow',
    rarity: 'rare',
  },
  {
    id: 'effect-particles',
    name: 'Particles',
    description: 'Floating particles',
    price: 800,
    icon: '🔮',
    type: 'effect',
    effectClass: 'particles',
    rarity: 'epic',
  },
  {
    id: 'effect-aura',
    name: 'Aura',
    description: 'Radiant aura effect',
    price: 1000,
    icon: '💫',
    type: 'effect',
    effectClass: 'aura',
    rarity: 'legendary',
  },
];

// Context types
interface ShopContextType {
  // User balance
  xpBalance: number;
  setXpBalance: (xp: number) => void;
  
  // Inventory
  purchasedItems: string[];
  equipItem: (itemId: string) => void;
  isItemPurchased: (itemId: string) => boolean;
  isItemEquipped: (itemId: string) => boolean;
  
  // Purchase
  purchaseItem: (item: ShopItem) => boolean;
  
  // Equipped items
  equippedFrame: string;
  equippedTheme: string;
  equippedTitle: string;
  equippedBadges: string[];
  equippedEffect: string;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

// Initial user data (in real app, this would come from backend)
const initialXP = 2450;
const initialPurchasedItems = ['frame-basic', 'title-student', 'theme-default', 'effect-none'];
const initialEquipped = {
  frame: 'frame-basic',
  theme: 'theme-default',
  title: 'title-student',
  effect: 'effect-none',
  badges: ['badge-early-bird'],
};

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [xpBalance, setXpBalance] = useState(initialXP);
  const [purchasedItems, setPurchasedItems] = useState<string[]>(initialPurchasedItems);
  const [equippedFrame, setEquippedFrame] = useState(initialEquipped.frame);
  const [equippedTheme, setEquippedTheme] = useState(initialEquipped.theme);
  const [equippedTitle, setEquippedTitle] = useState(initialEquipped.title);
  const [equippedBadges, setEquippedBadges] = useState<string[]>(initialEquipped.badges);
  const [equippedEffect, setEquippedEffect] = useState(initialEquipped.effect);

  const purchaseItem = useCallback((item: ShopItem): boolean => {
    if (purchasedItems.includes(item.id)) {
      return false; // Already purchased
    }
    if (xpBalance < item.price) {
      return false; // Not enough XP
    }
    
    setXpBalance(prev => prev - item.price);
    setPurchasedItems(prev => [...prev, item.id]);
    return true;
  }, [xpBalance, purchasedItems]);

  const equipItem = useCallback((itemId: string) => {
    // Determine item type and equip it
    if (avatarFrames.find(f => f.id === itemId)) {
      setEquippedFrame(itemId);
    } else if (profileThemes.find(t => t.id === itemId)) {
      setEquippedTheme(itemId);
    } else if (profileTitles.find(t => t.id === itemId)) {
      setEquippedTitle(itemId);
    } else if (badgeItems.find(b => b.id === itemId)) {
      setEquippedBadges(prev => {
        if (prev.includes(itemId)) {
          return prev.filter(id => id !== itemId);
        }
        if (prev.length >= 2) {
          return [prev[1], itemId]; // Max 2 badges
        }
        return [...prev, itemId];
      });
    } else if (profileEffects.find(e => e.id === itemId)) {
      setEquippedEffect(itemId);
    }
  }, []);

  const isItemPurchased = useCallback((itemId: string) => {
    return purchasedItems.includes(itemId);
  }, [purchasedItems]);

  const isItemEquipped = useCallback((itemId: string) => {
    if (badgeItems.find(b => b.id === itemId)) {
      return equippedBadges.includes(itemId);
    }
    return (
      itemId === equippedFrame ||
      itemId === equippedTheme ||
      itemId === equippedTitle ||
      itemId === equippedEffect
    );
  }, [equippedFrame, equippedTheme, equippedTitle, equippedBadges, equippedEffect]);

  return (
    <ShopContext.Provider
      value={{
        xpBalance,
        setXpBalance,
        purchasedItems,
        equipItem,
        isItemPurchased,
        isItemEquipped,
        purchaseItem,
        equippedFrame,
        equippedTheme,
        equippedTitle,
        equippedBadges,
        equippedEffect,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const getItemById = (id: string): ShopItem | undefined => {
  return (
    avatarFrames.find(f => f.id === id) ||
    profileThemes.find(t => t.id === id) ||
    profileTitles.find(t => t.id === id) ||
    badgeItems.find(b => b.id === id) ||
    profileEffects.find(e => e.id === id)
  );
};

