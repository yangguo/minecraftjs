# BlockCraft 🎮

A browser-based 3D Minecraft-style game built with Three.js and WebGL. Experience the magic of voxel-based building and exploration right in your browser - no downloads or plugins required!

![BlockCraft Logo](https://img.shields.io/badge/BlockCraft-Three.js-blue?style=for-the-badge&logo=three.js&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)
![WebGL](https://img.shields.io/badge/WebGL-Compatible-orange?style=for-the-badge)

> **⚠️ Important**: This repository is hosted at https://github.com/yangguo/minecraftjs.git

## 🌟 Features

### Core Gameplay
- **3D Voxel World**: Full 3D block-based world with 9 unique block types
- **First-Person Controls**: Immersive WASD movement with smooth mouse look
- **Building & Destruction**: Intuitive block placement and removal with mouse controls
- **Infinite Terrain**: Procedurally generated world with varied landscapes
- **Physics System**: Realistic gravity, jumping, and collision detection

### Visual Excellence
- **Modern Rendering**: Hardware-accelerated WebGL with Three.js r128
- **Dynamic Lighting**: Ambient, directional, and shadow mapping
- **Atmospheric Effects**: Fog, skybox, and environmental details
- **Beautiful Decorations**: Trees, clouds, floating islands, and water features
- **Responsive UI**: Clean HUD with health, hunger, and inventory systems

### Technical Features
- **Performance Optimized**: Targets 60 FPS with efficient rendering
- **Cross-Platform**: Works on desktop and mobile devices
- **No Installation**: Runs entirely in the browser
- **Modular Architecture**: Clean, maintainable codebase with ES6+ JavaScript

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)
- WebGL support enabled
- No additional downloads required

### Running the Game

1. **Clone the repository**
   ```bash
   git clone https://github.com/yangguo/minecraftjs.git
   cd BlockCraft
   ```

2. **Open in browser**
   ```bash
   # Option 1: Direct file opening
   open index.html
   
   # Option 2: Use a local server (recommended for CORS)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

3. **Alternative: Live Server**
   - Use VS Code with Live Server extension
   - Right-click `index.html` and select "Open with Live Server"

## 🎮 Game Controls

| Action | Control |
|--------|---------|
| **Movement** | WASD keys |
| **Look Around** | Mouse movement |
| **Jump** | Spacebar |
| **Place Block** | Left mouse button |
| **Break Block** | Right mouse button |
| **Select Block** | Number keys 1-9 |
| **Open Menu** | ESC key |

## 🧱 Block Types

| ID | Name | Color | Description |
|----|------|-------|-------------|
| 0 | Grass | `#4CAF50` | Basic building material, green aesthetic |
| 1 | Dirt | `#8B4513` | Common building material |
| 2 | Stone | `#808080` | Durable building material |
| 3 | Wood | `#CD853F` | Warm building material |
| 4 | Leaves | `#228B22` | Decorative plant blocks |
| 5 | Sand | `#F4A460` | Desert-style building material |
| 6 | Water | `#4169E1` | Transparent liquid blocks |
| 7 | Lava | `#FF6347` | Glowing dangerous blocks |
| 8 | Diamond | `#00CED1` | Precious glowing blocks |

## 🏗️ Project Structure

```
BlockCraft/
├── index.html              # Main game entry point
├── controls.html           # Game controls and instructions
├── about.html              # Project information
├── README.md               # This file
├── .gitignore              # Git ignore rules
├── .env                    # Environment configuration
├── js/
│   ├── game.js            # Advanced game engine
│   └── game-simple.js     # Simplified game version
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

## 🛠️ Development

### Architecture Overview

#### Core Technologies
- **Three.js r128**: 3D rendering engine and scene management
- **WebGL**: Hardware-accelerated graphics rendering
- **JavaScript ES6+**: Modern JavaScript with classes and modules
- **HTML5 Canvas**: Game rendering surface
- **CSS3**: Modern styling with animations and responsive design

#### Game Engine Structure
- **Main Game Class** (`js/game.js`): Advanced game engine with chunk system
- **Simple Game Class** (`js/game-simple.js`): Simplified version for basic functionality
- **Component-Based Architecture**: Modular systems for rendering, physics, and UI

#### Rendering Pipeline
- **InstancedMesh**: Efficient batch rendering for multiple blocks
- **Raycasting**: Block selection and interaction detection
- **Dynamic Lighting**: Ambient and directional lighting with shadows
- **Fog Effects**: Atmospheric depth rendering

### Building and Running

#### Local Development
1. **Direct HTML**: Open `index.html` in a modern web browser
2. **Local Server**: Use local server for CORS compliance
3. **No Build Process**: Direct HTML/JS/CSS - no compilation required

#### Browser Compatibility
- **Chrome 80+**: Full support with all features
- **Firefox 75+**: Full support with all features
- **Safari 13+**: Full support with all features
- **Edge 80+**: Full support with all features

### Testing

#### Manual Testing
- Play through game features
- Performance testing with FPS monitoring
- Cross-browser compatibility verification
- Responsive design testing on different screen sizes

#### Debugging
- Console logging for extensive debug information
- Debug HUD showing performance and position data
- Error handling with user feedback
- Browser dev tools for performance profiling

## 🎯 Performance Optimization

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

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# API Keys (for future features)
API_KEY=your_api_key_here

# Game Settings
RENDER_DISTANCE=16
GRAVITY=-0.02
MOVE_SPEED=0.1
JUMP_POWER=0.3

# Development
DEBUG_MODE=true
SHOW_FPS=true
```

### Customization

#### Adding New Block Types
```javascript
// In game.js or game-simple.js
this.blockTypes.push({
    name: 'custom_block',
    color: 0xFF00FF
});
```

#### Modifying World Generation
```javascript
// Adjust terrain generation parameters
const height = Math.floor(
    Math.sin(x * scale) * Math.cos(z * scale) * 5 + 
    Math.sin(x * scale * 2) * Math.cos(z * scale * 2) * 2 + 
    10
);
```

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines below.

### Development Workflow
1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

> **Note**: Repository URL: https://github.com/yangguo/minecraftjs.git

### Code Style Guidelines
- **ES6 Classes**: Modern JavaScript class syntax
- **Camel Case**: Variable and function naming
- **Modular Design**: Separate concerns into focused methods
- **Comments**: Add meaningful comments for complex logic
- **Performance First**: Consider performance impact of changes

### Testing Requirements
- **Manual Testing**: Ensure new features work as expected
- **Cross-Browser**: Test on Chrome, Firefox, Safari, and Edge
- **Performance**: Monitor FPS and memory usage
- **No Regressions**: Ensure existing functionality remains intact

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### MIT License Summary
- ✅ Commercial use
- ✅ Modification
- ✅ Distribution
- ✅ Private use
- ❗ Liability and warranty disclaimed

## 🙏 Credits

### Technology Credits
- **Three.js**: 3D JavaScript library by Ricardo Cabello
- **WebGL**: 3D graphics standard by Khronos Group
- **Inspiration**: Minecraft by Mojang Studios

### Asset Credits
- **Textures**: Custom designed for BlockCraft
- **Audio**: Original sound effects and ambient music
- **Icons**: Font Awesome and custom SVG icons

## 🐛 Troubleshooting

### Common Issues

#### WebGL Not Supported
**Problem**: Game doesn't load, shows WebGL error
**Solution**: 
- Use a modern browser
- Enable hardware acceleration in browser settings
- Update graphics drivers

#### Performance Issues
**Problem**: Low FPS or laggy gameplay
**Solution**:
- Close other browser tabs
- Reduce render distance in settings
- Ensure hardware acceleration is enabled
- Check system resources

#### Mouse Lock Issues
**Problem**: Mouse doesn't control camera
**Solution**:
- Click the game area to enable pointer lock
- Check browser permissions for pointer lock
- Try refreshing the page

#### Audio Not Playing
**Problem**: No sound effects or music
**Solution**:
- Interact with the page first (browser autoplay policy)
- Check browser audio permissions
- Ensure audio files are loaded correctly

### Debug Information
- **Console**: Check browser console for error messages
- **Performance**: Use browser dev tools for performance profiling
- **Network**: Monitor asset loading in network tab

## 📞 Support

### Getting Help
- **GitHub Issues**: Report bugs and request features
- **Documentation**: Check this README and inline code comments
- **Community**: Join our Discord community (coming soon)

### Reporting Bugs
When reporting bugs, please include:
- Browser and version
- Operating system
- Steps to reproduce the issue
- Expected vs actual behavior
- Console error messages (if any)

## 🗺️ Roadmap

### Phase 1: Core Features ✅
- [x] Basic 3D rendering
- [x] Player movement and controls
- [x] Block placement and destruction
- [x] Simple world generation
- [x] Basic UI/HUD

### Phase 2: Advanced Features (In Progress)
- [x] Infinite world generation with Perlin noise
- [x] Multiple biomes (forest, desert, snow)
- [x] Advanced lighting system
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

---

**Built with ❤️ using modern web technologies**

*BlockCraft demonstrates the power of WebGL and Three.js for creating immersive gaming experiences without requiring any plugins or downloads. This project serves as both a fun game and a showcase of modern web development capabilities.*