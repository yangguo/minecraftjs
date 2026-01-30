// BlockCraft - Three.js Minecraft 游戏主引擎
class BlockCraftGame {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        
        // 游戏状态
        this.isLoaded = false;
        this.isPaused = false;
        this.selectedBlockType = 0;
        this.blockTypes = [
            { name: 'grass', color: 0x4CAF50 },
            { name: 'dirt', color: 0x8B4513 },
            { name: 'stone', color: 0x808080 },
            { name: 'wood', color: 0xCD853F },
            { name: 'leaves', color: 0x228B22 },
            { name: 'sand', color: 0xF4A460 },
            { name: 'water', color: 0x4169E1 },
            { name: 'lava', color: 0xFF6347 },
            { name: 'diamond', color: 0x00CED1 }
        ];
        
        // 世界数据
        this.world = new Map();
        this.chunks = new Map();
        this.chunkSize = 16;
        this.renderDistance = 8;
        
        // 玩家数据
        this.player = {
            position: { x: 0, y: 5, z: 10 },
            velocity: { x: 0, y: 0, z: 0 },
            rotation: { x: 0, y: 0 },
            onGround: true,
            health: 20,
            hunger: 20
        };
        
        // 输入控制
        this.keys = {};
        this.mouse = { x: 0, y: 0, locked: false };
        
        // 性能监控
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 60;
        
        // 音效系统
        this.audioContext = null;
        this.sounds = {};
        this.backgroundMusic = null;
        
        // 纹理系统
        this.textures = {};
        this.textureLoader = null;
        
        this.init();
    }
    
    async init() {
        try {
            this.updateLoadingProgress(10, '初始化渲染器...');
            await this.initRenderer();
            
            this.updateLoadingProgress(20, '加载纹理...');
            await this.initTextures();
            
            this.updateLoadingProgress(30, '创建场景...');
            await this.initScene();
            
            this.updateLoadingProgress(50, '生成世界...');
            await this.generateWorld();
            
            this.updateLoadingProgress(70, '设置控制器...');
            await this.initControls();
            
            this.updateLoadingProgress(80, '初始化物理系统...');
            await this.initPhysics();
            
            this.updateLoadingProgress(90, '初始化音效系统...');
            await this.initAudio();
            
            this.updateLoadingProgress(100, '游戏加载完成！');
            this.isLoaded = true;
            
            setTimeout(() => {
                document.getElementById('loadingScreen').style.display = 'none';
                this.startGame();
            }, 1000);
            
        } catch (error) {
            console.error('游戏初始化失败:', error);
            this.showError('游戏加载失败，请刷新页面重试');
        }
    }
    
    updateLoadingProgress(percent, text) {
        const progressBar = document.getElementById('loadingProgress');
        const loadingText = document.getElementById('loadingText');
        
        if (progressBar && loadingText) {
            progressBar.style.width = percent + '%';
            loadingText.textContent = text;
        }
    }
    
    showError(message) {
        const loadingScreen = document.getElementById('loadingScreen');
        const loadingText = document.getElementById('loadingText');
        
        if (loadingText) {
            loadingText.textContent = message;
            loadingText.style.color = '#ff4444';
        }
    }
    
    async initTextures() {
        // 初始化纹理加载器
        this.textureLoader = new THREE.TextureLoader();
        
        // 加载所有纹理
        const texturePromises = [
            this.loadTexture('diamond', 'textures/diamond.png'),
            this.loadTexture('lava', 'textures/lava.png'),
            this.loadTexture('sand', 'textures/sand.png'),
            this.loadTexture('water', 'textures/water.png')
        ];
        
        try {
            await Promise.all(texturePromises);
            console.log('纹理加载完成');
        } catch (error) {
            console.warn('部分纹理加载失败:', error);
        }
    }
    
    async loadTexture(name, url) {
        return new Promise((resolve, reject) => {
            this.textureLoader.load(
                url,
                (texture) => {
                    // 设置纹理属性
                    texture.wrapS = THREE.RepeatWrapping;
                    texture.wrapT = THREE.RepeatWrapping;
                    texture.magFilter = THREE.NearestFilter;
                    texture.minFilter = THREE.NearestFilter;
                    texture.generateMipmaps = false;
                    
                    this.textures[name] = texture;
                    resolve(texture);
                },
                (progress) => {
                    // 可以在这里添加加载进度
                },
                (error) => {
                    console.warn(`加载纹理 ${name} 失败:`, error);
                    reject(error);
                }
            );
        });
    }
    
async initRenderer() {
        const canvas = document.getElementById('gameCanvas');
        
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: false
        });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x87CEEB, 1);
        
        // 启用阴影
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // 设置雾效
        this.renderer.setFog(new THREE.Fog(0x87CEEB, 50, 200));
    }
    
    async initScene() {
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x87CEEB, 10, 150);
        
        // 创建相机
        this.camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            0.1, 
            1000
        );
        this.camera.position.set(0, 5, 10);
        
        // 添加环境光
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        this.scene.add(ambientLight);
        
        // 添加主光源
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);
        
        // 添加补光
        const fillLight = new THREE.DirectionalLight(0x87CEEB, 0.3);
        fillLight.position.set(-50, 50, -50);
        this.scene.add(fillLight);
        
        // 添加方向光（太阳光）
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        
        // 设置阴影参数
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 500;
        directionalLight.shadow.camera.left = -100;
        directionalLight.shadow.camera.right = 100;
        directionalLight.shadow.camera.top = 100;
        directionalLight.shadow.camera.bottom = -100;
        
        this.scene.add(directionalLight);
        
        // 添加天空盒
        this.createSkybox();
    }
    
    createSkybox() {
        const skyGeometry = new THREE.SphereGeometry(500, 32, 32);
        const skyMaterial = new THREE.MeshBasicMaterial({
            color: 0x87CEEB,
            side: THREE.BackSide
        });
        const sky = new THREE.Mesh(skyGeometry, skyMaterial);
        this.scene.add(sky);
    }
    
    async generateWorld() {
        // 使用简单的噪声函数生成地形
        const worldSize = 64;
        const heightMap = this.generateHeightMap(worldSize);
        
        // 创建区块系统
        for (let chunkX = -2; chunkX <= 2; chunkX++) {
            for (let chunkZ = -2; chunkZ <= 2; chunkZ++) {
                await this.generateChunk(chunkX, chunkZ, heightMap);
            }
        }
        
        // 添加美丽的装饰
        this.generateBeautifulDecorations(heightMap);
    }
    
    generateBeautifulDecorations(heightMap) {
        // 生成树木
        for (let i = 0; i < 20; i++) {
            const x = (Math.random() - 0.5) * 80;
            const z = (Math.random() - 0.5) * 80;
            const height = heightMap[x + 32] ? heightMap[x + 32][z + 32] : 10;
            
            if (height > 5 && Math.random() > 0.7) {
                this.generateTree(x, height + 1, z);
            }
        }
        
        // 生成云朵
        for (let i = 0; i < 15; i++) {
            this.createCloud(
                (Math.random() - 0.5) * 120,
                20 + Math.random() * 25,
                (Math.random() - 0.5) * 120
            );
        }
        
        // 生成漂浮岛屿
        for (let i = 0; i < 2; i++) {
            this.generateFloatingIsland(
                (Math.random() - 0.5) * 60,
                20 + Math.random() * 10,
                (Math.random() - 0.5) * 60
            );
        }
    }
    
    generateTree(x, y, z) {
        const treeHeight = 4 + Math.floor(Math.random() * 3);
        
        // 树干
        for (let i = 0; i < treeHeight; i++) {
            this.createSingleBlock(x, y + i, z, 3); // wood
        }
        
        // 树叶
        const leafRadius = 2;
        for (let dx = -leafRadius; dx <= leafRadius; dx++) {
            for (let dy = -leafRadius; dy <= leafRadius; dy++) {
                for (let dz = -leafRadius; dz <= leafRadius; dz++) {
                    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                    if (distance <= leafRadius && Math.random() > 0.4) {
                        this.createSingleBlock(x + dx, y + treeHeight + dy, z + dz, 4); // leaves
                    }
                }
            }
        }
    }
    
    createCloud(x, y, z) {
        // 创建云朵
        const cloudSize = 2 + Math.random() * 2;
        for (let i = 0; i < cloudSize; i++) {
            for (let j = 0; j < cloudSize; j++) {
                if (Math.random() > 0.3) {
                    const geometry = new THREE.BoxGeometry(3, 1, 3);
                    const material = new THREE.MeshLambertMaterial({ 
                        color: 0xffffff,
                        transparent: true,
                        opacity: 0.7
                    });
                    const cloudBlock = new THREE.Mesh(geometry, material);
                    cloudBlock.position.set(
                        x + i * 3 - cloudSize * 1.5,
                        y,
                        z + j * 3 - cloudSize * 1.5
                    );
                    cloudBlock.castShadow = true;
                    this.scene.add(cloudBlock);
                }
            }
        }
    }
    
    generateFloatingIsland(x, y, z) {
        const size = 2 + Math.random() * 2;
        
        for (let dx = -size; dx <= size; dx++) {
            for (let dz = -size; dz <= size; dz++) {
                if (Math.sqrt(dx * dx + dz * dz) <= size) {
                    this.createSingleBlock(x + dx, y, z + dz, 2); // stone
                    this.createSingleBlock(x + dx, y + 1, z + dz, 0); // grass
                }
            }
        }
        
        // 在漂浮岛上生成小树
        if (Math.random() > 0.5) {
            this.generateTree(x, y + 2, z);
        }
    }
    
    createSingleBlock(x, y, z, type) {
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = this.getBlockMaterial(type);
        
        const block = new THREE.Mesh(geometry, material);
        block.position.set(x, y, z);
        block.castShadow = true;
        block.receiveShadow = true;
        
        this.scene.add(block);
        
        // 存储方块信息
        const key = `${Math.floor(x)},${Math.floor(y)},${Math.floor(z)}`;
        this.world.set(key, type);
    }
    
    generateHeightMap(size) {
        const heightMap = [];
        const scale = 0.1;
        
        for (let x = 0; x < size; x++) {
            heightMap[x] = [];
            for (let z = 0; z < size; z++) {
                // 简单的噪声函数
                const height = Math.floor(
                    Math.sin(x * scale) * Math.cos(z * scale) * 5 + 
                    Math.sin(x * scale * 2) * Math.cos(z * scale * 2) * 2 + 
                    10
                );
                heightMap[x][z] = Math.max(1, height);
            }
        }
        
        return heightMap;
    }
    
    async generateChunk(chunkX, chunkZ, heightMap) {
        const chunkKey = `${chunkX},${chunkZ}`;
        const chunkGroup = new THREE.Group();
        
        const startX = chunkX * this.chunkSize;
        const startZ = chunkZ * this.chunkSize;
        
        // 为每个方块类型创建InstancedMesh
        const blockInstances = new Map();
        
        for (let x = 0; x < this.chunkSize; x++) {
            for (let z = 0; z < this.chunkSize; z++) {
                const worldX = startX + x;
                const worldZ = startZ + z;
                const height = heightMap[worldX + 32] ? heightMap[worldX + 32][worldZ + 32] : 10;
                
                // 生成垂直的方块列
                for (let y = 0; y <= height; y++) {
                    const blockType = this.getBlockTypeAtHeight(y, height);
                    
                    if (!blockInstances.has(blockType)) {
                        const geometry = new THREE.BoxGeometry(1, 1, 1);
                        const material = this.getBlockMaterial(blockType);
                        const instancedMesh = new THREE.InstancedMesh(geometry, material, 1000);
                        instancedMesh.castShadow = true;
                        instancedMesh.receiveShadow = true;
                        chunkGroup.add(instancedMesh);
                        blockInstances.set(blockType, { mesh: instancedMesh, count: 0 });
                    }
                    
                    const instance = blockInstances.get(blockType);
                    const matrix = new THREE.Matrix4();
                    matrix.setPosition(worldX, y, worldZ);
                    instance.mesh.setMatrixAt(instance.count, matrix);
                    instance.count++;
                    
                    // 存储方块数据
                    const blockKey = `${worldX},${y},${worldZ}`;
                    this.world.set(blockKey, blockType);
                }
            }
        }
        
        // 更新实例数量
        blockInstances.forEach((instance, blockType) => {
            instance.mesh.count = instance.count;
            instance.mesh.instanceMatrix.needsUpdate = true;
        });
        
        this.scene.add(chunkGroup);
        this.chunks.set(chunkKey, chunkGroup);
    }
    
    getBlockTypeAtHeight(y, height) {
        if (y === height) {
            return 0; // 草地
        } else if (y > height - 3 && y < height) {
            return 1; // 泥土
        } else {
            return 2; // 石头
        }
    }
    
    async initControls() {
        // 初始化音效系统
        await this.initAudio();
        
        // 设置鼠标锁定控制
        document.addEventListener('click', () => {
            if (!this.mouse.locked) {
                document.getElementById('gameCanvas').requestPointerLock();
                this.playBackgroundMusic();
            }
        });
        
        document.addEventListener('pointerlockchange', () => {
            this.mouse.locked = document.pointerLockElement === document.getElementById('gameCanvas');
        });
        
        // 鼠标移动
        document.addEventListener('mousemove', (event) => {
            if (this.mouse.locked) {
                this.player.rotation.y -= event.movementX * 0.002;
                this.player.rotation.x -= event.movementY * 0.002;
                this.player.rotation.x = Math.max(-Math.PI/2, Math.min(Math.PI/2, this.player.rotation.x));
            }
        });
        
        // 键盘输入
        document.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
            
            // 数字键选择方块
            if (event.code >= 'Digit1' && event.code <= 'Digit9') {
                const slot = parseInt(event.code.slice(-1)) - 1;
                this.selectBlock(slot);
            }
            
            // ESC键暂停
            if (event.code === 'Escape') {
                this.togglePause();
            }
        });
        
        document.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });
        
        // 鼠标点击
        document.addEventListener('mousedown', (event) => {
            if (this.mouse.locked) {
                if (event.button === 0) {
                    this.placeBlock();
                } else if (event.button === 2) {
                    this.breakBlock();
                }
            }
        });
        
        // 阻止右键菜单
        document.addEventListener('contextmenu', (event) => {
            event.preventDefault();
        });
    }
    
    async initPhysics() {
        // 简单的物理系统
        this.gravity = -0.02;
        this.jumpPower = 0.3;
        this.moveSpeed = 0.1;
    }
    
    async initAudio() {
        try {
            // 创建音频上下文
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // 加载音效
            await this.loadSound('place', 'audio/place.mp3');
            await this.loadSound('break', 'audio/break.mp3');
            await this.loadSound('ambient', 'audio/ambient.mp3');
            
            console.log('音效系统初始化完成');
        } catch (error) {
            console.warn('音效系统初始化失败:', error);
        }
    }
    
    async loadSound(name, url) {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
            this.sounds[name] = audioBuffer;
        } catch (error) {
            console.warn(`加载音效 ${name} 失败:`, error);
        }
    }
    
    playSound(name, volume = 1.0) {
        if (!this.audioContext || !this.sounds[name]) return;
        
        try {
            const source = this.audioContext.createBufferSource();
            const gainNode = this.audioContext.createGain();
            
            source.buffer = this.sounds[name];
            gainNode.gain.value = volume;
            
            source.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            source.start();
        } catch (error) {
            console.warn(`播放音效 ${name} 失败:`, error);
        }
    }
    
    playBackgroundMusic() {
        if (!this.audioContext || !this.sounds.ambient || this.backgroundMusic) return;
        
        try {
            const source = this.audioContext.createBufferSource();
            const gainNode = this.audioContext.createGain();
            
            source.buffer = this.sounds.ambient;
            gainNode.gain.value = 0.3; // 降低背景音乐音量
            source.loop = true;
            
            source.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            source.start();
            this.backgroundMusic = source;
            
            console.log('背景音乐开始播放');
        } catch (error) {
            console.warn('播放背景音乐失败:', error);
        }
    }
    
    selectBlock(slot) {
        this.selectedBlockType = slot;
        
        // 更新UI
        document.querySelectorAll('.hotbar-slot').forEach((el, index) => {
            el.classList.toggle('active', index === slot);
        });
    }
    
    placeBlock() {
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
        
        const intersects = raycaster.intersectObjects(this.scene.children, true);
        
        if (intersects.length > 0) {
            const intersect = intersects[0];
            const normal = intersect.face.normal;
            const position = intersect.point.add(normal.multiplyScalar(0.5));
            
            const blockX = Math.floor(position.x);
            const blockY = Math.floor(position.y);
            const blockZ = Math.floor(position.z);
            
            this.addBlock(blockX, blockY, blockZ, this.selectedBlockType);
            this.playSound('place', 0.5); // 播放放置音效
        }
    }
    
    breakBlock() {
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
        
        const intersects = raycaster.intersectObjects(this.scene.children, true);
        
        if (intersects.length > 0) {
            const intersect = intersects[0];
            const position = intersect.point.sub(intersect.face.normal.multiplyScalar(0.1));
            
            const blockX = Math.floor(position.x);
            const blockY = Math.floor(position.y);
            const blockZ = Math.floor(position.z);
            
            this.removeBlock(blockX, blockY, blockZ);
            this.playSound('break', 0.6); // 播放破坏音效
        }
    }
    
    addBlock(x, y, z, blockType) {
        const blockKey = `${x},${y},${z}`;
        
        if (!this.world.has(blockKey)) {
            this.world.set(blockKey, blockType);
            
            // 创建新的方块网格
            const geometry = new THREE.BoxGeometry(1, 1, 1);
            const material = this.getBlockMaterial(blockType);
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(x, y, z);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            
            this.scene.add(mesh);
        }
    }
    
    removeBlock(x, y, z) {
        const blockKey = `${x},${y},${z}`;
        
        if (this.world.has(blockKey)) {
            this.world.delete(blockKey);
            
            // 移除方块网格（简化版本）
            // 在实际应用中，需要从对应的chunk中移除
        }
    }
    
    checkBlockCollision(x, y, z) {
        // 检查指定位置是否有方块 - 完整的AABB碰撞检测
        const playerSize = 0.4; // 玩家碰撞箱半径
        const playerHeight = 1.8; // 玩家高度
        const eyeHeight = 1.6; // 视角高度（从脚到眼睛）
        
        // 由于方块中心在整数坐标，实际占用范围是 ±0.5
        // 所以坐标需要用 Math.floor(coord + 0.5) 来映射到方块格
        const toBlockCoord = (v) => Math.floor(v + 0.5);
        
        const topOffset = playerHeight - eyeHeight; // 头顶到眼睛的高度
        
        // 检查玩家边界框的所有角点
        const checkPoints = [
            // 底部四个角（脚部）
            { x: x - playerSize, y: y - eyeHeight, z: z - playerSize },
            { x: x + playerSize, y: y - eyeHeight, z: z - playerSize },
            { x: x - playerSize, y: y - eyeHeight, z: z + playerSize },
            { x: x + playerSize, y: y - eyeHeight, z: z + playerSize },
            // 顶部四个角（头部）
            { x: x - playerSize, y: y + topOffset, z: z - playerSize },
            { x: x + playerSize, y: y + topOffset, z: z - playerSize },
            { x: x - playerSize, y: y + topOffset, z: z + playerSize },
            { x: x + playerSize, y: y + topOffset, z: z + playerSize },
            // 中心点（额外检查）
            { x: x, y: y - eyeHeight / 2, z: z }
        ];
        
        for (let point of checkPoints) {
            const blockX = toBlockCoord(point.x);
            const blockY = toBlockCoord(point.y);
            const blockZ = toBlockCoord(point.z);
            
            const key = `${blockX},${blockY},${blockZ}`;
            
            if (this.world.has(key)) {
                return true; // 发现碰撞
            }
        }
        
        return false; // 没有碰撞
    }
    
    updatePlayer() {
        if (this.isPaused) return;
        
        // 更新相机旋转
        this.camera.rotation.x = this.player.rotation.x;
        this.camera.rotation.y = this.player.rotation.y;
        
        // 计算移动方向
        const forward = new THREE.Vector3(
            -Math.sin(this.player.rotation.y),
            0,
            -Math.cos(this.player.rotation.y)
        );
        const right = new THREE.Vector3(
            Math.cos(this.player.rotation.y),
            0,
            -Math.sin(this.player.rotation.y)
        );
        
        // 处理移动输入
        const moveVector = new THREE.Vector3(0, 0, 0);
        
        if (this.keys['KeyW']) moveVector.add(forward);
        if (this.keys['KeyS']) moveVector.sub(forward);
        if (this.keys['KeyA']) moveVector.sub(right);
        if (this.keys['KeyD']) moveVector.add(right);
        
        if (moveVector.length() > 0) {
            moveVector.normalize().multiplyScalar(this.moveSpeed);
            
            // 水平碰撞检测 - 只检查玩家当前位置的高度
            const nextX = this.player.position.x + moveVector.x;
            const nextZ = this.player.position.z + moveVector.z;
            
            // 分别检查X和Z方向的碰撞
            let canMoveX = true;
            let canMoveZ = true;
            
            // 检查X方向移动
            if (this.checkBlockCollision(nextX, this.player.position.y, this.player.position.z)) {
                canMoveX = false;
            }
            
            // 检查Z方向移动
            if (this.checkBlockCollision(this.player.position.x, this.player.position.y, nextZ)) {
                canMoveZ = false;
            }
            
            // 检查对角线移动
            if (canMoveX && canMoveZ && this.checkBlockCollision(nextX, this.player.position.y, nextZ)) {
                canMoveX = false;
                canMoveZ = false;
            }
            
            // 应用允许的移动
            if (canMoveX) {
                this.player.position.x = nextX;
            }
            if (canMoveZ) {
                this.player.position.z = nextZ;
            }
        }
        
        // 检查是否在地面上
        const eyeHeight = 1.6;
        const onGround = this.player.position.y <= eyeHeight || 
                        this.checkBlockCollision(this.player.position.x, this.player.position.y - 0.2, this.player.position.z);
        
        // 跳跃
        if (this.keys['Space'] && onGround) {
            this.player.velocity.y = this.jumpPower;
            this.player.onGround = false;
        }
        
        // 应用重力
        this.player.velocity.y += this.gravity;
        
        // 预测下一个位置
        const nextY = this.player.position.y + this.player.velocity.y;
        
        // 垂直碰撞检测
        if (this.player.velocity.y > 0) {
            // 向上移动时检查头部碰撞
            if (this.checkBlockCollision(this.player.position.x, nextY + (1.8 - eyeHeight), this.player.position.z)) {
                this.player.velocity.y = 0;
            } else {
                this.player.position.y = nextY;
            }
        } else {
            // 向下移动时检查脚部碰撞
            if (this.checkBlockCollision(this.player.position.x, nextY, this.player.position.z)) {
                // 站在方块顶部（方块中心 + 0.5）
                const blockY = Math.floor((nextY - eyeHeight) + 0.5);
                this.player.position.y = blockY + 0.5 + eyeHeight;
                this.player.velocity.y = 0;
                this.player.onGround = true;
            } else {
                this.player.position.y = nextY;
                this.player.onGround = false;
            }
        }
        
        // 地面碰撞（防止掉出世界）
        if (this.player.position.y <= eyeHeight) {
            this.player.position.y = eyeHeight;
            this.player.velocity.y = 0;
            this.player.onGround = true;
        }
        
        // 更新相机位置
        this.camera.position.set(
            this.player.position.x,
            this.player.position.y,
            this.player.position.z
        );
    }
    
    updateHUD() {
        // 更新位置显示
        const posElement = document.getElementById('position');
        if (posElement) {
            posElement.textContent = `X:${Math.floor(this.player.position.x)} Y:${Math.floor(this.player.position.y)} Z:${Math.floor(this.player.position.z)}`;
        }
        
        // 更新旋转显示
        const rotElement = document.getElementById('rotation');
        if (rotElement) {
            const rotX = Math.floor(this.player.rotation.x * 180 / Math.PI);
            const rotY = Math.floor(this.player.rotation.y * 180 / Math.PI);
            rotElement.textContent = `X:${rotX} Y:${rotY}`;
        }
        
        // 更新FPS
        const fpsElement = document.getElementById('fps');
        if (fpsElement) {
            fpsElement.textContent = Math.round(this.fps);
        }
        
        // 更新区块信息
        const chunkElement = document.getElementById('chunks');
        if (chunkElement) {
            chunkElement.textContent = `已加载: ${this.chunks.size} 个区块`;
        }
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        
        const menuScreen = document.getElementById('menuScreen');
        if (this.isPaused) {
            menuScreen.style.display = 'flex';
            if (this.mouse.locked) {
                document.exitPointerLock();
            }
        } else {
            menuScreen.style.display = 'none';
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // 计算FPS
        this.frameCount++;
        const currentTime = performance.now();
        if (currentTime - this.lastTime >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastTime = currentTime;
        }
        
        if (this.isLoaded && !this.isPaused) {
            this.updatePlayer();
            this.updateHUD();
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    startGame() {
        this.animate();
        
        // 窗口大小调整
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
}

// 全局函数
function resumeGame() {
    if (window.game) {
        window.game.togglePause();
    }
}

function showControls() {
    alert('游戏控制说明：\n\n' +
          'WASD - 移动角色\n' +
          '鼠标 - 控制视角\n' +
          '左键 - 放置方块\n' +
          '右键 - 破坏方块\n' +
          '数字键1-9 - 选择方块类型\n' +
          '空格 - 跳跃\n' +
          'Shift - 蹲伏\n' +
          'ESC - 打开菜单');
}

function showSettings() {
    alert('设置功能开发中...');
}

function exitGame() {
    if (confirm('确定要退出游戏吗？')) {
        window.location.href = 'about.html';
    }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    window.game = new BlockCraftGame();
});