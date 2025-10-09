# BlockCraft - Three.js Minecraft Game Project

## Project Overview

BlockCraft is a browser-based 3D Minecraft-style game built with Three.js and WebGL. This project demonstrates modern web development capabilities by creating a fully functional voxel-based building game that runs entirely in the browser without any plugins or downloads.

### Key Features
- **3D Voxel World**: Full 3D block-based world with 9 different block types
- **First-Person Controls**: Immersive WASD movement with mouse look
- **Building & Destruction**: Place and break blocks with intuitive mouse controls
- **Modern UI**: Clean, responsive HUD with health, hunger, and hotbar systems
- **Performance Optimized**: Targets 60 FPS with efficient rendering techniques
- **Cross-Platform**: Works on desktop and mobile devices

## Technical Architecture

### Core Technologies
- **Three.js r128**: 3D rendering engine and scene management
- **WebGL**: Hardware-accelerated graphics rendering
- **JavaScript ES6+**: Modern JavaScript with classes and modules
- **HTML5 Canvas**: Game rendering surface
- **CSS3**: Modern styling with animations and responsive design

### Game Engine Structure
- **Main Game Class** (`js/game.js`): Advanced game engine with chunk system
- **Simple Game Class** (`js/game-simple.js`): Simplified version for basic functionality
- **Component-Based Architecture**: Modular systems for rendering, physics, and UI

### Rendering Pipeline
- **InstancedMesh**: Efficient batch rendering for multiple blocks
- **Raycasting**: Block selection and interaction detection
- **Dynamic Lighting**: Ambient and directional lighting with shadows
- **Fog Effects**: Atmospheric depth rendering

## File Structure

```
OKComputer_Minecraft/
├── index.html              # Main game page with complete UI
├── controls.html           # Game controls and instructions
├── about.html              # Project information and team details
├── interaction.md          # Interaction design documentation
├── outline.md              # Project overview and technical specs
├── .env                    # Environment configuration (API keys)
├── js/
│   ├── game.js            # Advanced game engine (657 lines)
│   └── game-simple.js     # Simplified game engine
├── textures/
│   ├── diamond.png        # Diamond block texture
│   ├── lava.png           # Lava block texture
│   ├── sand.png           # Sand block texture
│   └── water.png          # Water block texture
└── audio/
    ├── ambient.mp3        # Background ambient sound
    ├── break.mp3          # Block breaking sound effect
    └── place.mp3          # Block placing sound effect
```

## Game Systems

### Block Types
1. **Grass** (0x4CAF50): Basic building material, green aesthetic
2. **Dirt** (0x8B4513): Common building material
3. **Stone** (0x808080): Durable building material
4. **Wood** (0xCD853F): Warm building material
5. **Leaves** (0x228B22): Decorative plant blocks
6. **Sand** (0xF4A60): Desert-style building material
7. **Water** (0x4169E1): Transparent liquid blocks
8. **Lava** (0xFF6347): Glowing dangerous blocks
9. **Diamond** (0x00CED1): Precious glowing blocks

### World Generation
- **Procedural Generation**: Random terrain using mathematical algorithms
- **Chunk System**: 16x16 chunk-based world loading
- **Infinite World**: Dynamically loaded/unloaded chunks
- **Biome Support**: Different terrain types (planned feature)

### Player Controls
- **Movement**: WASD keys for forward/backward/left/right
- **Jump**: Spacebar for jumping with gravity physics
- **Look**: Mouse movement for camera rotation (pointer lock)
- **Block Placement**: Left mouse button
- **Block Destruction**: Right mouse button
- **Block Selection**: Number keys 1-9 or mouse wheel
- **Menu**: ESC key for game menu

### Physics System
- **Gravity**: Realistic player gravity and falling
- **Collision Detection**: AABB (Axis-Aligned Bounding Box) collision
- **Ground Detection**: Prevents player from falling through ground
- **Velocity System**: Smooth movement with acceleration/deceleration

## User Interface

### HUD Elements
- **Crosshair**: Center screen aiming reticle
- **Health Bar**: 10 heart icons showing player health
- **Hunger Bar**: 10 food icons showing player hunger
- **Hotbar**: 9-slot inventory with block selection
- **Debug Info**: FPS counter, position, rotation, and chunk status
- **Controls Hint**: On-screen control reminders

### Menu Systems
- **Loading Screen**: Progress bar with world generation status
- **Pause Menu**: Resume, controls, settings, and exit options
- **Settings Panel**: Graphics, audio, and control configuration
- **Controls Page**: Detailed control instructions and block guide

## Performance Optimization

### Rendering Optimizations
- **Frustum Culling**: Only render visible blocks
- **Instanced Rendering**: Batch render identical blocks
- **LOD System**: Level of Detail for distant objects
- **Texture Atlasing**: Reduce texture switching overhead

### Memory Management
- **Chunk Unloading**: Remove distant chunks from memory
- **Object Pooling**: Reuse block objects instead of creating new ones
- **Garbage Collection**: Minimize object creation in game loop

### Target Performance
- **60 FPS**: Target frame rate for smooth gameplay
- **16 Chunks**: Render distance for balance of quality/performance
- **WebGL**: Hardware acceleration for optimal performance

## Development Workflow

### Building and Running
1. **Local Development**: Open `index.html` in a modern web browser
2. **Web Server**: Use local server for CORS compliance (optional)
3. **No Build Process**: Direct HTML/JS/CSS - no compilation required
4. **Browser Compatibility**: Chrome, Firefox, Safari, Edge (modern versions)

### Testing
- **Manual Testing**: Play through game features
- **Performance Testing**: Monitor FPS and memory usage
- **Cross-Browser Testing**: Verify compatibility across browsers
- **Responsive Testing**: Test on different screen sizes

### Debugging
- **Console Logging**: Extensive debug information in browser console
- **Debug HUD**: On-screen performance and position information
- **Error Handling**: Graceful error handling with user feedback

## Development Conventions

### Code Style
- **ES6 Classes**: Modern JavaScript class syntax
- **Camel Case**: Variable and function naming
- **Modular Design**: Separate concerns into focused methods
- **Commentary**: Chinese comments for user-facing text

### File Organization
- **Separation of Concerns**: HTML structure, CSS styling, JS logic
- **Asset Management**: Organized textures and audio folders
- **Documentation**: Markdown files for project documentation
- **Environment**: `.env` file for configuration

### Git Workflow (Recommended)
- **Feature Branches**: Separate branches for new features
- **Commit Messages**: Clear, descriptive commit messages
- **Version Control**: Track changes to game logic and assets

## Future Development Plans

### Phase 1: Core Features ✅
- [x] Basic 3D rendering
- [x] Player movement and controls
- [x] Block placement and destruction
- [x] Simple world generation
- [x] Basic UI/HUD

### Phase 2: Advanced Features (In Progress)
- [ ] Infinite world generation with Perlin noise
- [ ] Multiple biomes (forest, desert, snow)
- [ ] Advanced lighting system
- [ ] Particle effects for block breaking
- [ ] Sound system integration

### Phase 3: Game Mechanics
- [ ] Inventory system with item stacking
- [ ] Crafting system
- [ ] Health and hunger mechanics
- [ ] Day/night cycle
- [ ] Mobs and entities

### Phase 4: Multiplayer (Future)
- [ ] WebSocket networking
- [ ] Server-side world management
- [ ] Player synchronization
- [ ] Chat system
- [ ] Collaborative building

## Browser Compatibility

### Supported Browsers
- **Chrome 80+**: Full support with all features
- **Firefox 75+**: Full support with all features
- **Safari 13+**: Full support with all features
- **Edge 80+**: Full support with all features

### Required Features
- **WebGL**: Hardware-accelerated 3D graphics
- **Pointer Lock API**: Mouse capture for first-person controls
- **Canvas API**: 2D/3D rendering surface
- **ES6**: Modern JavaScript features

### Mobile Support
- **Touch Controls**: Basic touch support for mobile devices
- **Responsive Design**: Adapts to different screen sizes
- **Performance**: Optimized for mobile hardware limitations

## Security Considerations

### Client-Side Security
- **Input Validation**: Sanitize all user inputs
- **XSS Prevention**: Avoid dynamic code execution
- **CORS Compliance**: Proper cross-origin resource sharing

### Performance Security
- **Memory Leaks**: Proper cleanup of event listeners and objects
- **Infinite Loops**: Prevent game freezing from logic errors
- **Resource Limits**: Bound world size and object counts

## Contributing Guidelines

### Code Contributions
1. **Follow Existing Style**: Maintain consistency with current codebase
2. **Test Thoroughly**: Ensure new features don't break existing functionality
3. **Document Changes**: Update documentation for new features
4. **Performance First**: Consider performance impact of changes

### Asset Contributions
- **Texture Format**: PNG format with transparency support
- **Audio Format**: MP3 or OGG for sound effects
- **File Size**: Optimize assets for web delivery
- **Naming Convention**: Use descriptive, lowercase names

## Troubleshooting

### Common Issues
- **WebGL Not Supported**: Use modern browser or enable hardware acceleration
- **Performance Issues**: Reduce render distance or close other tabs
- **Mouse Lock Issues**: Click game area to enable pointer lock
- **Audio Not Playing**: Browser may block autoplay - interact with page first

### Debug Information
- **Console**: Check browser console for error messages
- **Performance**: Use browser dev tools for performance profiling
- **Network**: Monitor asset loading in network tab

## License and Credits

### Technology Credits
- **Three.js**: 3D JavaScript library by Ricardo Cabello
- **WebGL**: 3D graphics standard by Khronos Group
- **Inspiration**: Minecraft by Mojang Studios

### Project Credits
- **Development**: Web game development team
- **Design**: UI/UX design professionals
- **Testing**: Quality assurance and beta testers
- **Documentation**: Technical writers and documentation team

---

*This project serves as a demonstration of modern web development capabilities and 3D game development in the browser. It showcases the power of WebGL and Three.js for creating immersive gaming experiences without requiring any plugins or downloads.*