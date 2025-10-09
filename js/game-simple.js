// BlockCraft - 简化版Three.js Minecraft游戏
class SimpleBlockCraftGame {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        
        // 游戏状态
        this.isLoaded = false;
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
        
        // 玩家数据
        this.player = {
            position: { x: 0, y: 5, z: 10 },
            rotation: { x: 0, y: 0 },
            velocity: { x: 0, y: 0, z: 0 }
        };
        
        // 输入控制
        this.keys = {};
        this.mouse = { locked: false };
        
        // 世界数据
        this.world = new Map();
        this.blocks = [];
        
        // 纹理系统
        this.textures = {};
        this.textureLoader = null;
        
        // 音效系统
        this.audioContext = null;
        this.sounds = {};
        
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
            this.showError('游戏加载失败: ' + error.message);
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
    
    getBlockMaterial(blockType) {
        // 根据方块类型返回对应的材质
        const blockInfo = this.blockTypes[blockType];
        
        // 检查是否有对应的纹理
        if (this.textures[blockInfo.name]) {
            return new THREE.MeshLambertMaterial({ 
                map: this.textures[blockInfo.name]
            });
        }
        
        // 如果没有纹理，使用颜色
        return new THREE.MeshLambertMaterial({ 
            color: blockInfo.color 
        });
    }

    async initRenderer() {
        const canvas = document.getElementById('gameCanvas');
        
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true
        });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x87CEEB, 1);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.gammaOutput = true;
        this.renderer.gammaFactor = 2.2;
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
        
        // 添加光源
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);
        
        // 添加额外的光源来增强效果
        const fillLight = new THREE.DirectionalLight(0x87CEEB, 0.3);
        fillLight.position.set(-50, 50, -50);
        this.scene.add(fillLight);
        
        // 创建地面
        this.createGround();
    }
    
    createGround() {
        // 创建更大的地面
        const groundSize = 200;
        const groundGeometry = new THREE.PlaneGeometry(groundSize, groundSize);
        const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x4CAF50 });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = 0;
        ground.receiveShadow = true;
        this.scene.add(ground);
        
        // 创建海洋
        this.createOcean();
        
        // 创建天空盒
        this.createSkybox();
        
        // 创建云朵
        this.createClouds();
    }
    
    createOcean() {
        // 创建海洋水面
        const oceanSize = 300;
        const oceanGeometry = new THREE.PlaneGeometry(oceanSize, oceanSize);
        const oceanMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x006994,
            transparent: true,
            opacity: 0.8
        });
        const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
        ocean.rotation.x = -Math.PI / 2;
        ocean.position.y = -0.5;
        this.scene.add(ocean);
    }
    
    createSkybox() {
        // 创建天空盒
        const skyGeometry = new THREE.SphereGeometry(500, 32, 32);
        const skyMaterial = new THREE.MeshBasicMaterial({
            color: 0x87CEEB,
            side: THREE.BackSide
        });
        const sky = new THREE.Mesh(skyGeometry, skyMaterial);
        this.scene.add(sky);
    }
    
    createClouds() {
        // 创建云朵
        for (let i = 0; i < 20; i++) {
            this.createCloud(
                (Math.random() - 0.5) * 150,
                20 + Math.random() * 30,
                (Math.random() - 0.5) * 150
            );
        }
    }
    
    createCloud(x, y, z) {
        // 创建云朵（由多个白色方块组成）
        const cloudSize = 3 + Math.random() * 2;
        for (let i = 0; i < cloudSize; i++) {
            for (let j = 0; j < cloudSize; j++) {
                for (let k = 0; k < 2; k++) {
                    if (Math.random() > 0.3) {
                        const cloudGeometry = new THREE.BoxGeometry(2, 1, 2);
                        const cloudMaterial = new THREE.MeshLambertMaterial({ 
                            color: 0xffffff,
                            transparent: true,
                            opacity: 0.8
                        });
                        const cloudBlock = new THREE.Mesh(cloudGeometry, cloudMaterial);
                        cloudBlock.position.set(
                            x + i * 2 - cloudSize,
                            y + k,
                            z + j * 2 - cloudSize
                        );
                        this.scene.add(cloudBlock);
                    }
                }
            }
        }
    }
    
    async generateWorld() {
        // 生成美丽的世界
        const worldSize = 80;
        
        // 生成地形
        for (let x = -worldSize; x <= worldSize; x += 3) {
            for (let z = -worldSize; z <= worldSize; z += 3) {
                // 使用简单的噪声函数生成地形高度
                const height = this.getTerrainHeight(x, z);
                
                // 生成地层
                for (let y = 0; y <= height; y++) {
                    let blockType;
                    
                    if (y === height && height > 2) {
                        // 顶层草地
                        blockType = 0; // grass
                    } else if (y > height - 3 && height > 2) {
                        // 泥土层
                        blockType = 1; // dirt
                    } else if (y > 0) {
                        // 石头层
                        blockType = 2; // stone
                    } else {
                        continue; // 不生成地下层
                    }
                    
                    this.createBlock(x, y, z, blockType);
                }
                
                // 生成地表装饰
                if (height > 2 && Math.random() > 0.8) {
                    this.generateSurfaceDecoration(x, height + 1, z);
                }
            }
        }
        
        // 生成树木
        this.generateTrees();
        
        // 生成海滩
        this.generateBeaches();
        
        // 生成漂浮的岛屿
        this.generateFloatingIslands();
        
        // 生成水域
        this.generateWaterFeatures();
    }
    
    generateWaterFeatures() {
        // 生成池塘
        const pondCount = 3;
        for (let i = 0; i < pondCount; i++) {
            const x = (Math.random() - 0.5) * 80;
            const z = (Math.random() - 0.5) * 80;
            const radius = 3 + Math.random() * 3;
            
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dz = -radius; dz <= radius; dz++) {
                    if (Math.sqrt(dx * dx + dz * dz) <= radius) {
                        const groundY = this.getTerrainHeight(x + dx, z + dz);
                        if (groundY <= 2) {
                            this.createBlock(x + dx, groundY, z + dz, 6); // water
                        }
                    }
                }
            }
        }
        
        // 生成河流
        const riverPoints = 20;
        let riverX = 0;
        let riverZ = -40;
        
        for (let i = 0; i < riverPoints; i++) {
            riverX += (Math.random() - 0.5) * 8;
            riverZ += 4;
            
            for (let w = -2; w <= 2; w++) {
                const groundY = this.getTerrainHeight(riverX + w, riverZ);
                if (groundY <= 3) {
                    this.createBlock(riverX + w, groundY, riverZ, 6); // water
                }
            }
        }
    }
    
    getTerrainHeight(x, z) {
        // 简单的地形高度函数
        const distance = Math.sqrt(x * x + z * z);
        const baseHeight = Math.max(0, 3 - distance / 30);
        
        // 添加一些随机变化
        const noise = Math.sin(x * 0.1) * Math.cos(z * 0.1) * 2;
        const randomVariation = (Math.random() - 0.5) * 1.5;
        
        return Math.max(0, Math.floor(baseHeight + noise + randomVariation));
    }
    
    generateSurfaceDecoration(x, y, z) {
        const decoration = Math.random();
        
        if (decoration > 0.7) {
            // 生成花朵
            this.createBlock(x, y, z, 4); // leaves (作为花朵)
        } else if (decoration > 0.5) {
            // 生成高草
            this.createBlock(x, y, z, 0); // grass
            this.createBlock(x, y + 1, z, 0); // grass
        }
    }
    
    generateTrees() {
        // 生成树木
        const treeCount = 15;
        
        for (let i = 0; i < treeCount; i++) {
            const x = (Math.random() - 0.5) * 120;
            const z = (Math.random() - 0.5) * 120;
            const groundY = this.getTerrainHeight(x, z);
            
            if (groundY > 2) {
                this.createTree(x, groundY + 1, z);
            }
        }
    }
    
    createTree(x, y, z) {
        const treeHeight = 4 + Math.floor(Math.random() * 3);
        
        // 树干
        for (let i = 0; i < treeHeight; i++) {
            this.createBlock(x, y + i, z, 3); // wood
        }
        
        // 树叶
        const leafRadius = 2 + Math.floor(Math.random() * 2);
        for (let dx = -leafRadius; dx <= leafRadius; dx++) {
            for (let dy = -leafRadius; dy <= leafRadius; dy++) {
                for (let dz = -leafRadius; dz <= leafRadius; dz++) {
                    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                    if (distance <= leafRadius && Math.random() > 0.3) {
                        this.createBlock(x + dx, y + treeHeight + dy, z + dz, 4); // leaves
                    }
                }
            }
        }
    }
    
    generateBeaches() {
        // 生成海滩
        for (let angle = 0; angle < Math.PI * 2; angle += 0.3) {
            const distance = 40 + Math.random() * 20;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            
            // 创建沙滩
            for (let i = 0; i < 5; i++) {
                for (let j = 0; j < 5; j++) {
                    if (Math.random() > 0.3) {
                        this.createBlock(x + i - 2, 1, z + j - 2, 5); // sand
                    }
                }
            }
        }
    }
    
    generateFloatingIslands() {
        // 生成漂浮的岛屿
        const islandCount = 3;
        
        for (let i = 0; i < islandCount; i++) {
            const x = (Math.random() - 0.5) * 100;
            const y = 25 + Math.random() * 15;
            const z = (Math.random() - 0.5) * 100;
            const size = 3 + Math.random() * 2;
            
            for (let dx = -size; dx <= size; dx++) {
                for (let dz = -size; dz <= size; dz++) {
                    if (Math.sqrt(dx * dx + dz * dz) <= size) {
                        this.createBlock(x + dx, y, z + dz, 2); // stone
                        this.createBlock(x + dx, y + 1, z + dz, 0); // grass
                    }
                }
            }
            
            // 在漂浮岛上生成小树
            if (Math.random() > 0.5) {
                this.createTree(x, y + 2, z);
            }
        }
    }
    
    createBlock(x, y, z, type) {
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = this.getBlockMaterial(type);
        
        const block = new THREE.Mesh(geometry, material);
        block.position.set(x, y, z);
        block.castShadow = true;
        block.receiveShadow = true;
        
        this.scene.add(block);
        this.blocks.push(block);
        
        // 存储方块信息
        const key = `${Math.floor(x)},${Math.floor(y)},${Math.floor(z)}`;
        this.world.set(key, { type, mesh: block });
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

    async initControls() {
        // 鼠标锁定
        document.addEventListener('click', () => {
            if (!this.mouse.locked) {
                document.getElementById('gameCanvas').requestPointerLock();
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
        
        // 键盘控制
        document.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
            
            // 数字键选择方块
            if (event.code >= 'Digit1' && event.code <= 'Digit9') {
                const slot = parseInt(event.code.slice(-1)) - 1;
                this.selectBlock(slot);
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
        
        const intersects = raycaster.intersectObjects(this.blocks);
        
        if (intersects.length > 0) {
            const intersect = intersects[0];
            const normal = intersect.face.normal;
            const position = intersect.point.add(normal.multiplyScalar(0.5));
            
            const blockX = Math.floor(position.x);
            const blockY = Math.floor(position.y);
            const blockZ = Math.floor(position.z);
            
            const key = `${blockX},${blockY},${blockZ}`;
            if (!this.world.has(key)) {
                this.createBlock(blockX, blockY, blockZ, this.selectedBlockType);
                this.playSound('place', 0.5);
            }
        }
    }
    
    breakBlock() {
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
        
        const intersects = raycaster.intersectObjects(this.blocks);
        
        if (intersects.length > 0) {
            const block = intersects[0].object;
            const position = block.position;
            
            // 从场景中移除
            this.scene.remove(block);
            
            // 从数组中移除
            const index = this.blocks.indexOf(block);
            if (index > -1) {
                this.blocks.splice(index, 1);
            }
            
            // 从世界中移除
            const key = `${Math.floor(position.x)},${Math.floor(position.y)},${Math.floor(position.z)}`;
            this.world.delete(key);
            
            this.playSound('break', 0.6);
        }
    }
    
    checkGroundCollision() {
        // 检查玩家是否在地面上
        return this.player.position.y <= 1.6;
    }
    
    checkBlockCollision(x, y, z) {
        // 检查指定位置是否有方块 - 完整的AABB碰撞检测
        const playerSize = 0.3; // 玩家碰撞箱半径
        const playerHeight = 1.8; // 玩家高度
        
        // 检查玩家边界框的所有角点
        const checkPoints = [
            // 底部四个角
            { x: x - playerSize, y: y - playerHeight, z: z - playerSize },
            { x: x + playerSize, y: y - playerHeight, z: z - playerSize },
            { x: x - playerSize, y: y - playerHeight, z: z + playerSize },
            { x: x + playerSize, y: y - playerHeight, z: z + playerSize },
            // 顶部四个角
            { x: x - playerSize, y: y, z: z - playerSize },
            { x: x + playerSize, y: y, z: z - playerSize },
            { x: x - playerSize, y: y, z: z + playerSize },
            { x: x + playerSize, y: y, z: z + playerSize },
            // 中心点（额外检查）
            { x: x, y: y - playerHeight/2, z: z }
        ];
        
        for (let point of checkPoints) {
            const blockX = Math.floor(point.x);
            const blockY = Math.floor(point.y);
            const blockZ = Math.floor(point.z);
            
            const key = `${blockX},${blockY},${blockZ}`;
            
            if (this.world.has(key)) {
                const blockData = this.world.get(key);
                const blockType = typeof blockData === 'object' ? blockData.type : blockData;
                // 检查是否是固体方块（水、树叶等可以穿过）
                if (this.isSolidBlock(blockType)) {
                    return true; // 发现碰撞
                }
            }
        }
        
        return false; // 没有碰撞
    }
    
    isSolidBlock(blockType) {
        // 定义哪些方块是固体的（不能穿过）
        const solidBlocks = [0, 1, 2, 3, 5, 8]; // grass, dirt, stone, wood, sand, diamond
        return solidBlocks.includes(blockType);
    }
    
    updatePlayer() {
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
            moveVector.normalize().multiplyScalar(0.1);
            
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
        const onGround = this.player.position.y <= 1.6 || 
                        this.checkBlockCollision(this.player.position.x, this.player.position.y - 0.2, this.player.position.z);
        
        // 跳跃
        if (this.keys['Space'] && onGround) {
            this.player.velocity.y = 0.3;
        }
        
        // 应用重力
        this.player.velocity.y -= 0.02;
        
        // 预测下一个位置
        const nextY = this.player.position.y + this.player.velocity.y;
        
        // 垂直碰撞检测
        if (this.player.velocity.y > 0) {
            // 向上移动时检查头部碰撞
            if (this.checkBlockCollision(this.player.position.x, nextY + 1.8, this.player.position.z)) {
                this.player.velocity.y = 0;
            } else {
                this.player.position.y = nextY;
            }
        } else {
            // 向下移动时检查脚部碰撞
            if (this.checkBlockCollision(this.player.position.x, nextY, this.player.position.z)) {
                this.player.position.y = Math.floor(nextY) + 1.8; // 站在方块顶部
                this.player.velocity.y = 0;
            } else {
                this.player.position.y = nextY;
            }
        }
        
        // 地面碰撞（防止掉出世界）
        if (this.player.position.y <= 1.6) {
            this.player.position.y = 1.6;
            this.player.velocity.y = 0;
        }
        
        // 更新相机位置
        this.camera.position.set(
            this.player.position.x,
            this.player.position.y,
            this.player.position.z
        );
        
        // 更新HUD
        this.updateHUD();
    }
    
    updateHUD() {
        const posElement = document.getElementById('position');
        if (posElement) {
            posElement.textContent = `X:${Math.floor(this.player.position.x)} Y:${Math.floor(this.player.position.y)} Z:${Math.floor(this.player.position.z)}`;
        }
        
        const rotElement = document.getElementById('rotation');
        if (rotElement) {
            const rotX = Math.floor(this.player.rotation.x * 180 / Math.PI);
            const rotY = Math.floor(this.player.rotation.y * 180 / Math.PI);
            rotElement.textContent = `X:${rotX} Y:${rotY}`;
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        if (this.isLoaded) {
            this.updatePlayer();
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

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    window.game = new SimpleBlockCraftGame();
});