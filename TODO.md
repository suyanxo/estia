# Shops Feature Implementation

## Step 1: Create Shop Context (State Management)
- [x] Create `src/context/ShopContext.tsx`
- [x] Define shop items data structure
- [x] Implement purchase and equip functionality
- [x] Manage user XP balance

## Step 2: Create Shops Page
- [x] Create `src/pages/Shops.tsx`
- [x] Display user's XP balance
- [x] Create category tabs (Avatar Frames, Profile Themes, Titles, Badges, Effects)
- [x] Shop items grid with prices and preview
- [x] Purchase functionality
- [x] Show purchased/equipped items section

## Step 3: Update Layout Navigation
- [x] Add Shops nav item with Shop icon to `src/components/Layout.tsx`

## Step 4: Update App Routes
- [x] Add `/shops` route to `src/App.tsx`
- [x] Import Shops component

## Step 5: Update Profile Page
- [x] Add "Shop" button to profile
- [x] Display equipped avatar frame around avatar
- [x] Apply equipped profile theme colors
- [x] Show equipped title and badges

## Step 6: Test and Verify
- [ ] Verify shop loads correctly
- [ ] Test purchase functionality
- [ ] Verify equipped items show on profile
- [ ] Check navigation works

---

## Shop Items Plan

### Avatar Frames
| Item | Price | Description |
|------|-------|-------------|
| Basic Black | Free | Simple black border |
| Gold Frame | 500 XP | Elegant gold border |
| Silver Frame | 350 XP | Clean silver border |
| Glowing Blue | 750 XP | Blue glow effect |
| Diamond Edge | 1000 XP | Diamond-like edges |
| Rainbow | 1200 XP | Colorful gradient frame |

### Profile Themes
| Item | Price | Description |
|------|-------|-------------|
| Default | Free | Classic white theme |
| Dark Mode | 300 XP | Dark elegant theme |
| Ocean Blue | 300 XP | Blue accent theme |
| Forest Green | 300 XP | Green accent theme |
| Sunset Gradient | 500 XP | Warm gradient theme |
| Midnight | 600 XP | Deep dark blue theme |

### Profile Titles
| Item | Price | Description |
|------|-------|-------------|
| Student | Free | Default title |
| Scholar | 200 XP | Academic achiever |
| Master | 500 XP | Study master |
| Legend | 800 XP | Top performer |
| Pro | 1000 XP | Professional student |
| Elite | 1500 XP | Elite achiever |

### Badges (Display on Profile)
| Item | Price | Description |
|------|-------|-------------|
| Early Bird | 150 XP | Morning study badge |
| Night Owl | 150 XP | Night study badge |
| Streak Master | 300 XP | High streak badge |
| Note Sharer | 200 XP | Notes contributor |
| Team Player | 250 XP | Group study badge |
| Champion | 500 XP | Leaderboard winner |

### Profile Effects
| Item | Price | Description |
|------|-------|-------------|
| None | Free | No special effects |
| Sparkles | 400 XP | Subtle sparkle effect |
| Glow | 600 XP | Soft ambient glow |
| Particles | 800 XP | Floating particles |
| Aura | 1000 XP | Radiant aura effect |

