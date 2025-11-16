// Mountain Racer - Hill Climb Racing Clone
// Main Game Engine

const { Engine, Render, Runner, World, Bodies, Body, Events, Composite, Constraint } = Matter;

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.engine = Engine.create();
        this.world = this.engine.world;
        this.world.gravity.y = 1;
        
        // Game state
        this.gameStarted = false;
        this.gameOver = false;
        this.distance = 0;
        this.coins = 0;
        this.fuel = 100;
        this.maxFuel = 100;
        this.score = 0;
        
        // Controls
        this.keys = {
            up: false,
            down: false,
            left: false,
            right: false
        };
        
        // Camera
        this.cameraX = 0;
        this.cameraY = 0;
        
        // Terrain
        this.terrainSegments = [];
        this.terrainBodies = [];
        this.lastTerrainX = 0;
        this.segmentWidth = 100;
        
        // Coins
        this.coinObjects = [];
        
        // Vehicle
        this.vehicle = null;
        
        this.setupCanvas();
        this.setupControls();
        this.setupUI();
        this.initTerrain();
        this.createVehicle();
        this.startGameLoop();
    }
    
    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight - 90; // Account for ad banner
        this.ctx = this.canvas.getContext('2d');
        
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight - 90;
        });
    }
    
    setupControls() {
        window.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') this.keys.up = true;
            if (e.key === 'ArrowDown') this.keys.down = true;
            if (e.key === 'ArrowLeft') this.keys.left = true;
            if (e.key === 'ArrowRight') this.keys.right = true;
        });
        
        window.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowUp') this.keys.up = false;
            if (e.key === 'ArrowDown') this.keys.down = false;
            if (e.key === 'ArrowLeft') this.keys.left = false;
            if (e.key === 'ArrowRight') this.keys.right = false;
        });
    }
    
    setupUI() {
        document.getElementById('startBtn').addEventListener('click', () => {
            document.getElementById('startScreen').classList.add('hidden');
            this.gameStarted = true;
        });
        
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restart();
        });
    }
    
    initTerrain() {
        // Create initial terrain segments
        for (let i = 0; i < 20; i++) {
            this.addTerrainSegment();
        }
    }
    
    addTerrainSegment() {
        const x = this.lastTerrainX;
        const baseY = this.canvas.height - 150;
        
        // Generate varied terrain height
        const heightVariation = Math.sin(x * 0.01) * 100 + Math.cos(x * 0.02) * 50;
        const y = baseY + heightVariation;
        
        this.terrainSegments.push({ x, y });
        
        // Create physics body for terrain
        if (this.terrainSegments.length > 1) {
            const prev = this.terrainSegments[this.terrainSegments.length - 2];
            const curr = this.terrainSegments[this.terrainSegments.length - 1];
            
            const angle = Math.atan2(curr.y - prev.y, curr.x - prev.x);
            const length = Math.sqrt(Math.pow(curr.x - prev.x, 2) + Math.pow(curr.y - prev.y, 2));
            const centerX = (prev.x + curr.x) / 2;
            const centerY = (prev.y + curr.y) / 2;
            
            const ground = Bodies.rectangle(centerX, centerY, length, 20, {
                isStatic: true,
                angle: angle,
                friction: 0.8,
                render: { fillStyle: '#8B4513' }
            });
            
            World.add(this.world, ground);
            this.terrainBodies.push(ground);
            
            // Randomly spawn coins
            if (Math.random() > 0.7) {
                this.spawnCoin(centerX, centerY - 80);
            }
        }
        
        this.lastTerrainX += this.segmentWidth;
    }
    
    spawnCoin(x, y) {
        const coin = {
            x: x,
            y: y,
            radius: 15,
            collected: false,
            rotation: 0
        };
        this.coinObjects.push(coin);
    }
    
    createVehicle() {
        const startX = 200;
        const startY = this.canvas.height - 300;
        
        // Car body
        const carBody = Bodies.rectangle(startX, startY, 80, 40, {
            density: 0.002,
            friction: 0.8,
            render: { fillStyle: '#FF4444' }
        });
        
        // Wheels
        const wheelRadius = 20;
        const wheelFront = Bodies.circle(startX + 30, startY + 30, wheelRadius, {
            density: 0.004,
            friction: 1.5,
            render: { fillStyle: '#333333' }
        });
        
        const wheelBack = Bodies.circle(startX - 30, startY + 30, wheelRadius, {
            density: 0.004,
            friction: 1.5,
            render: { fillStyle: '#333333' }
        });
        
        // Suspension constraints
        const suspensionFront = Constraint.create({
            bodyA: carBody,
            pointA: { x: 30, y: 20 },
            bodyB: wheelFront,
            stiffness: 0.5,
            damping: 0.1,
            length: 15
        });
        
        const suspensionBack = Constraint.create({
            bodyA: carBody,
            pointA: { x: -30, y: 20 },
            bodyB: wheelBack,
            stiffness: 0.5,
            damping: 0.1,
            length: 15
        });
        
        // Axle constraints for rotation
        const axleFront = Constraint.create({
            bodyA: carBody,
            pointA: { x: 30, y: 20 },
            bodyB: wheelFront,
            stiffness: 1,
            length: 0
        });
        
        const axleBack = Constraint.create({
            bodyA: carBody,
            pointA: { x: -30, y: 20 },
            bodyB: wheelBack,
            stiffness: 1,
            length: 0
        });
        
        this.vehicle = {
            body: carBody,
            wheelFront: wheelFront,
            wheelBack: wheelBack,
            suspensionFront: suspensionFront,
            suspensionBack: suspensionBack
        };
        
        World.add(this.world, [
            carBody,
            wheelFront,
            wheelBack,
            suspensionFront,
            suspensionBack
        ]);
    }
    
    updateVehicle() {
        if (!this.vehicle || !this.gameStarted || this.gameOver) return;
        
        const speed = 0.015;
        const torque = 0.05;
        
        // Acceleration
        if (this.keys.up && this.fuel > 0) {
            Body.setAngularVelocity(this.vehicle.wheelBack, -speed);
            Body.setAngularVelocity(this.vehicle.wheelFront, -speed);
            this.fuel -= 0.1;
            if (this.fuel < 0) this.fuel = 0;
        }
        
        // Brake/Reverse
        if (this.keys.down) {
            Body.setAngularVelocity(this.vehicle.wheelBack, speed * 0.5);
            Body.setAngularVelocity(this.vehicle.wheelFront, speed * 0.5);
        }
        
        // Tilt left
        if (this.keys.left) {
            Body.setAngularVelocity(this.vehicle.body, -torque);
        }
        
        // Tilt right
        if (this.keys.right) {
            Body.setAngularVelocity(this.vehicle.body, torque);
        }
        
        // Update distance
        this.distance = Math.max(0, Math.floor(this.vehicle.body.position.x / 10));
        
        // Check for game over conditions
        if (this.fuel <= 0) {
            this.endGame();
        }
        
        // Check if vehicle is upside down
        const angle = this.vehicle.body.angle % (Math.PI * 2);
        if ((angle > Math.PI / 2 && angle < Math.PI * 1.5) || 
            (angle < -Math.PI / 2 && angle > -Math.PI * 1.5)) {
            if (Math.abs(this.vehicle.body.velocity.x) < 0.1 && 
                Math.abs(this.vehicle.body.velocity.y) < 0.1) {
                this.endGame();
            }
        }
    }
    
    updateCamera() {
        if (!this.vehicle) return;
        
        const targetX = this.vehicle.body.position.x - this.canvas.width / 3;
        const targetY = this.vehicle.body.position.y - this.canvas.height / 2;
        
        this.cameraX += (targetX - this.cameraX) * 0.1;
        this.cameraY += (targetY - this.cameraY) * 0.1;
    }
    
    updateTerrain() {
        if (!this.vehicle) return;
        
        // Add new terrain segments as vehicle moves forward
        while (this.lastTerrainX < this.vehicle.body.position.x + this.canvas.width) {
            this.addTerrainSegment();
        }
        
        // Remove old terrain segments
        const removeThreshold = this.vehicle.body.position.x - this.canvas.width;
        while (this.terrainBodies.length > 0 && 
               this.terrainBodies[0].position.x < removeThreshold) {
            World.remove(this.world, this.terrainBodies[0]);
            this.terrainBodies.shift();
            this.terrainSegments.shift();
        }
    }
    
    updateCoins() {
        if (!this.vehicle) return;
        
        this.coinObjects.forEach(coin => {
            if (coin.collected) return;
            
            const dx = this.vehicle.body.position.x - coin.x;
            const dy = this.vehicle.body.position.y - coin.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 40) {
                coin.collected = true;
                this.coins++;
                this.fuel = Math.min(this.maxFuel, this.fuel + 5); // Coins give fuel
            }
            
            coin.rotation += 0.05;
        });
        
        // Remove collected coins that are off-screen
        this.coinObjects = this.coinObjects.filter(coin => {
            return !coin.collected || coin.x > this.vehicle.body.position.x - this.canvas.width;
        });
    }
    
    updateUI() {
        document.getElementById('distance').textContent = this.distance + 'm';
        document.getElementById('coins').textContent = this.coins;
        
        const fuelPercent = Math.max(0, (this.fuel / this.maxFuel) * 100);
        document.getElementById('fuelBar').style.width = fuelPercent + '%';
        document.getElementById('fuelPercent').textContent = Math.floor(fuelPercent) + '%';
        
        // Change fuel bar color based on level
        const fuelBar = document.getElementById('fuelBar');
        if (fuelPercent > 50) {
            fuelBar.className = 'fuel-bar bg-gradient-to-r from-green-500 to-green-400 h-full rounded-full';
        } else if (fuelPercent > 25) {
            fuelBar.className = 'fuel-bar bg-gradient-to-r from-yellow-500 to-yellow-400 h-full rounded-full';
        } else {
            fuelBar.className = 'fuel-bar bg-gradient-to-r from-red-500 to-red-400 h-full rounded-full pulse';
        }
    }
    
    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.save();
        this.ctx.translate(-this.cameraX, -this.cameraY);
        
        // Draw terrain
        this.ctx.fillStyle = '#8B4513';
        this.ctx.strokeStyle = '#654321';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        
        if (this.terrainSegments.length > 0) {
            this.ctx.moveTo(this.terrainSegments[0].x, this.terrainSegments[0].y);
            for (let i = 1; i < this.terrainSegments.length; i++) {
                this.ctx.lineTo(this.terrainSegments[i].x, this.terrainSegments[i].y);
            }
            this.ctx.lineTo(this.terrainSegments[this.terrainSegments.length - 1].x, this.canvas.height + this.cameraY + 1000);
            this.ctx.lineTo(this.terrainSegments[0].x, this.canvas.height + this.cameraY + 1000);
            this.ctx.closePath();
            this.ctx.fill();
            this.ctx.stroke();
        }
        
        // Draw grass on terrain
        this.ctx.fillStyle = '#228B22';
        this.ctx.beginPath();
        if (this.terrainSegments.length > 0) {
            this.ctx.moveTo(this.terrainSegments[0].x, this.terrainSegments[0].y - 10);
            for (let i = 1; i < this.terrainSegments.length; i++) {
                this.ctx.lineTo(this.terrainSegments[i].x, this.terrainSegments[i].y - 10);
            }
            for (let i = this.terrainSegments.length - 1; i >= 0; i--) {
                this.ctx.lineTo(this.terrainSegments[i].x, this.terrainSegments[i].y);
            }
            this.ctx.closePath();
            this.ctx.fill();
        }
        
        // Draw coins
        this.coinObjects.forEach(coin => {
            if (coin.collected) return;
            
            this.ctx.save();
            this.ctx.translate(coin.x, coin.y);
            this.ctx.rotate(coin.rotation);
            
            // Coin body
            const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, coin.radius);
            gradient.addColorStop(0, '#FFD700');
            gradient.addColorStop(0.7, '#FFA500');
            gradient.addColorStop(1, '#DAA520');
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(0, 0, coin.radius, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Coin border
            this.ctx.strokeStyle = '#DAA520';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            // Coin shine
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.beginPath();
            this.ctx.arc(-5, -5, 5, 0, Math.PI * 2);
            this.ctx.fill();
            
            this.ctx.restore();
        });
        
        // Draw vehicle
        if (this.vehicle) {
            // Car body
            this.ctx.save();
            this.ctx.translate(this.vehicle.body.position.x, this.vehicle.body.position.y);
            this.ctx.rotate(this.vehicle.body.angle);
            
            // Main body
            this.ctx.fillStyle = '#FF4444';
            this.ctx.fillRect(-40, -20, 80, 40);
            
            // Cabin
            this.ctx.fillStyle = '#CC0000';
            this.ctx.fillRect(-20, -35, 40, 20);
            
            // Window
            this.ctx.fillStyle = '#87CEEB';
            this.ctx.fillRect(-15, -32, 30, 12);
            
            // Details
            this.ctx.strokeStyle = '#990000';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(-40, -20, 80, 40);
            
            this.ctx.restore();
            
            // Wheels
            [this.vehicle.wheelFront, this.vehicle.wheelBack].forEach(wheel => {
                this.ctx.save();
                this.ctx.translate(wheel.position.x, wheel.position.y);
                this.ctx.rotate(wheel.angle);
                
                // Tire
                this.ctx.fillStyle = '#333333';
                this.ctx.beginPath();
                this.ctx.arc(0, 0, 20, 0, Math.PI * 2);
                this.ctx.fill();
                
                // Rim
                this.ctx.fillStyle = '#666666';
                this.ctx.beginPath();
                this.ctx.arc(0, 0, 12, 0, Math.PI * 2);
                this.ctx.fill();
                
                // Spokes
                this.ctx.strokeStyle = '#888888';
                this.ctx.lineWidth = 2;
                for (let i = 0; i < 6; i++) {
                    const angle = (Math.PI * 2 / 6) * i;
                    this.ctx.beginPath();
                    this.ctx.moveTo(0, 0);
                    this.ctx.lineTo(Math.cos(angle) * 15, Math.sin(angle) * 15);
                    this.ctx.stroke();
                }
                
                this.ctx.restore();
            });
        }
        
        this.ctx.restore();
    }
    
    startGameLoop() {
        const runner = Runner.create();
        Runner.run(runner, this.engine);
        
        const gameLoop = () => {
            if (this.gameStarted && !this.gameOver) {
                this.updateVehicle();
                this.updateCamera();
                this.updateTerrain();
                this.updateCoins();
                this.updateUI();
            }
            
            this.render();
            requestAnimationFrame(gameLoop);
        };
        
        gameLoop();
    }
    
    endGame() {
        if (this.gameOver) return;
        
        this.gameOver = true;
        this.score = this.distance + (this.coins * 10);
        
        document.getElementById('finalDistance').textContent = this.distance + 'm';
        document.getElementById('finalCoins').textContent = this.coins;
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOverScreen').classList.remove('hidden');
    }
    
    restart() {
        // Clear world
        World.clear(this.world);
        Engine.clear(this.engine);
        
        // Reset state
        this.gameOver = false;
        this.distance = 0;
        this.coins = 0;
        this.fuel = 100;
        this.score = 0;
        this.cameraX = 0;
        this.cameraY = 0;
        this.terrainSegments = [];
        this.terrainBodies = [];
        this.lastTerrainX = 0;
        this.coinObjects = [];
        
        // Recreate game
        this.initTerrain();
        this.createVehicle();
        
        // Hide game over screen
        document.getElementById('gameOverScreen').classList.add('hidden');
        
        this.updateUI();
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new Game();
});
