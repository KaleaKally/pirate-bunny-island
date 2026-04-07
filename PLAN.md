# Pirate Bunny Island - Contest Game MVP

## Project Overview
- **Name:** Pirate Bunny Island
- **Type:** 3D exploration game (single-player)
- **Engine:** Three.js (vanilla, single HTML file)
- **Visual Style:** Watercolor post-processing effect
- **Platform:** Web (desktop + mobile)
- **Target:** Win AI game contest

---

## MVP Features

### Core Gameplay
1. **Open World Island** - Single island ~200x200 units with beach, forest, hills
2. **Pirate Bunny Player** - Low-poly bunny character with machete
3. **Movement** - WASD/arrows (desktop), virtual joystick (mobile)
4. **Ostrich Riding** - Find ostriches, press E to ride (2x speed)
5. **Treasure** - Hidden treasure chest to collect
6. **Ship** - Beached ship, find to win (unlocks "Next Island" screen)
7. **Monsters** - Zombies/snakes roaming the island
8. **Combat** - Rock-Paper-Scissors (Attack vs Block vs Dodge)

### Visual
- Watercolor post-processing (Kuwahara filter + paper texture)
- Procedural low-poly geometry (no external assets)
- Muted pastel color palette

### Technical
- Single HTML file, all code inline
- No loading screens (~2-3 sec procedural init)
- Mobile responsive with touch controls

---

## Implementation Steps

### Phase 1: Scene Setup & Environment
- [ ] 1.1 Create index.html with Three.js CDN import
- [ ] 1.2 Set up WebGL renderer, scene, camera
- [ ] 1.3 Add lighting (ambient + directional + hemisphere)
- [ ] 1.4 Create procedural island terrain (heightmap-based)
- [ ] 1.5 Add ocean water plane with basic reflection
- [ ] 1.6 Add sky/background color (warm sunset palette)

### Phase 2: Player Character
- [ ] 2.1 Create bunny character from primitives (body, head, ears, tail)
- [ ] 2.2 Add pirate accessories (eyepatch, bandana)
- [ ] 2.3 Implement WASD/Arrow movement
- [ ] 2.4 Third-person camera follow (smooth lerp)
- [ ] 2.5 Add collision detection with terrain

### Phase 3: Ostrich System
- [ ] 3.1 Create ostrich character (body, neck, legs)
- [ ] 3.2 Place 3-5 ostriches randomly on island
- [ ] 3.3 Add proximity detection (show "Press E" prompt)
- [ ] 3.4 Implement riding state (player attached to ostrich)
- [ ] 3.5 Add speed boost when riding (2x)

### Phase 4: Treasure & Ship (Win Conditions)
- [ ] 4.1 Create treasure chest (open/closed states)
- [ ] 4.2 Hide treasure behind terrain features
- [ ] 4.3 Add sparkle particle effect
- [ ] 4.4 Create beached ship model
- [ ] 4.5 Implement win condition (collect treasure + find ship)
- [ ] 4.6 Add "You Win!" overlay screen

### Phase 5: Monster System
- [ ] 5.1 Create zombie/snake monsters (simple low-poly)
- [ ] 5.2 Place 5-8 monsters randomly on island
- [ ] 5.3 Implement wandering AI (random movement)
- [ ] 5.4 Add chase behavior when player is close
- [ ] 5.5 Collision detection triggers combat

### Phase 6: Combat System
- [ ] 6.1 Create rock-paper-scissors combat UI
- [ ] 6.2 Implement player choice (Attack/Block/Dodge buttons)
- [ ] 6.3 Random monster choice
- [ ] 6.4 Best-of-3 round logic
- [ ] 6.5 Win: +coins, weapon drop chance
- [ ] 6.6 Lose: respawn at island start, lose half coins
- [ ] 6.7 Add weapon tier system (Machete → Cutlass → Sabre → Pirate Blade)

### Phase 7: Watercolor Post-Processing
- [ ] 7.1 Set up Three.js EffectComposer
- [ ] 7.2 Implement Kuwahara filter shader
- [ ] 7.3 Add paper texture overlay
- [ ] 7.4 Tune color palette (muted pastels)
- [ ] 7.5 Test performance (optimize if needed)

### Phase 8: Mobile Support
- [ ] 8.1 Add virtual joystick (left side)
- [ ] 8.2 Add action button (right side, context-sensitive)
- [ ] 8.3 Make combat buttons touch-friendly
- [ ] 8.4 Responsive UI scaling
- [ ] 8.5 Test on mobile device

### Phase 9: Polish & Sound (Optional - Later)
- [ ] 9.1 Add Web Audio API sound effects
- [ ] 9.2 Add ambient island sounds
- [ ] 9.3 Particle effects (footprints, dust)
- [ ] 9.4 Loading indicator during init
- [ ] 9.5 Performance optimization
- [ ] 9.6 Cross-browser testing

---

## Technical Details

### Color Palette
```
--sand: #E8D4A8
--ocean: #5B9AA0
--grass: #7BA05B
--forest: #4A6B3A
--sky: #FFE4C9
--bunny: #F5F5F5
--pirate-red: #8B2323
--gold: #D4AF37
```

### Weapon Stats
| Tier | Weapon | Damage Bonus | Drop Chance |
|------|--------|--------------|-------------|
| 1 | Machete | 0% | Start |
| 2 | Cutlass | +25% | 20% |
| 3 | Sabre | +50% | 10% |
| 4 | Pirate Blade | +75% | 5% |

### Combat Rules
- Attack (✊) beats Dodge (✌️)
- Block (✋) beats Attack (✊)
- Dodge (✌️) beats Block (✋)
- Best of 3 rounds per encounter

---

## File Structure
```
/pirate-bunny-island/
├── PLAN.md          # This file
└── index.html       # All game code (single file, inline)
```

---

## Success Criteria
- Game loads in < 5 seconds on desktop
- Game is playable on mobile without login
- Watercolor aesthetic is distinctive and polished
- Core loop (explore → find treasure → find ship) is fun
- Combat feels fair and exciting
- No critical bugs at release
