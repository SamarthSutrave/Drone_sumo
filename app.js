// Advanced Traffic Simulation System with Drone Coordination
class TrafficSimulationSystem {
    constructor() {
        this.canvas = document.getElementById('simulationCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // System state
        this.isRunning = true;
        this.simulationSpeed = 1;
        this.animationTime = 0;
        this.frameCount = 0;
        
        // Entity collections
        this.vehicles = [];
        this.drones = [];
        this.trafficLights = [];
        this.cellularTowers = [];
        this.emergencies = [];
        this.roads = [];
        
        // Animation and interaction
        this.packetAnimations = [];
        this.selectedEntity = null;
        this.mousePos = { x: 0, y: 0 };
        
        // Statistics
        this.stats = {
            vehicleCount: 0,
            droneCount: 0,
            avgSpeed: 0,
            emergencyCount: 0,
            networkHealth: 98
        };
        
        this.initializeSystem();
    }

    initializeSystem() {
        this.setupCanvas();
        this.createRoadNetwork();
        this.initializeTrafficLights();
        this.initializeCellularTowers();
        this.initializeVehicles();
        this.initializeDrones();
        this.initializeEmergencies();
        this.setupEventListeners();
        this.startSimulation();
        this.addSystemMessage("🚁 Traffic Simulation System Initialized Successfully", "success");
        this.addSystemMessage("📊 All systems operational and ready", "info");
        this.addSystemMessage("🌐 Network connections established", "success");
    }

    setupCanvas() {
        // Set up canvas dimensions and scaling
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        
        // Set up coordinate system
        this.canvasWidth = this.canvas.width;
        this.canvasHeight = this.canvas.height;
        
        this.addSystemMessage(`📐 Canvas initialized: ${this.canvasWidth}x${this.canvasHeight}px`, "info");
    }

    createRoadNetwork() {
        // Create a comprehensive road network with intersections
        this.roads = [
            // Horizontal roads
            { id: 'H1', start: { x: 50, y: 200 }, end: { x: this.canvasWidth - 50, y: 200 }, lanes: 2, direction: 'horizontal' },
            { id: 'H2', start: { x: 50, y: 400 }, end: { x: this.canvasWidth - 50, y: 400 }, lanes: 2, direction: 'horizontal' },
            { id: 'H3', start: { x: 50, y: 600 }, end: { x: this.canvasWidth - 50, y: 600 }, lanes: 2, direction: 'horizontal' },
            
            // Vertical roads
            { id: 'V1', start: { x: 300, y: 50 }, end: { x: 300, y: this.canvasHeight - 50 }, lanes: 2, direction: 'vertical' },
            { id: 'V2', start: { x: 600, y: 50 }, end: { x: 600, y: this.canvasHeight - 50 }, lanes: 2, direction: 'vertical' },
            { id: 'V3', start: { x: 900, y: 50 }, end: { x: 900, y: this.canvasHeight - 50 }, lanes: 2, direction: 'vertical' }
        ];
    }

    initializeTrafficLights() {
        this.trafficLights = [
            { id: 'TL1', x: 300, y: 200, phase: 'red', timer: 30, maxTimer: 30, type: 'red' },
            { id: 'TL2', x: 600, y: 200, phase: 'green', timer: 25, maxTimer: 25, type: 'green' },
            { id: 'TL3', x: 900, y: 200, phase: 'yellow', timer: 5, maxTimer: 5, type: 'yellow' },
            { id: 'TL4', x: 300, y: 400, phase: 'green', timer: 20, maxTimer: 20, type: 'green' },
            { id: 'TL5', x: 600, y: 400, phase: 'red', timer: 35, maxTimer: 35, type: 'red' },
            { id: 'TL6', x: 900, y: 400, phase: 'green', timer: 28, maxTimer: 28, type: 'green' },
            { id: 'TL7', x: 300, y: 600, phase: 'yellow', timer: 3, maxTimer: 5, type: 'yellow' },
            { id: 'TL8', x: 600, y: 600, phase: 'red', timer: 15, maxTimer: 30, type: 'red' },
            { id: 'TL9', x: 900, y: 600, phase: 'green', timer: 22, maxTimer: 25, type: 'green' }
        ];
    }

    initializeCellularTowers() {
        this.cellularTowers = [
            { 
                id: 'TOWER-A', 
                x: 200, 
                y: 150, 
                range: 180, 
                connectedDrones: [], 
                bandwidth: 78, 
                packets: 0,
                dataRate: 150 
            },
            { 
                id: 'TOWER-B', 
                x: 700, 
                y: 300, 
                range: 160, 
                connectedDrones: [], 
                bandwidth: 45, 
                packets: 0,
                dataRate: 140 
            },
            { 
                id: 'TOWER-C', 
                x: 1000, 
                y: 500, 
                range: 170, 
                connectedDrones: [], 
                bandwidth: 52, 
                packets: 0,
                dataRate: 160 
            }
        ];
    }

    initializeVehicles() {
        const vehicleTypes = ['car', 'truck', 'bus', 'motorcycle'];
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545', '#D2BA4C'];
        
        for (let i = 0; i < 8; i++) {
            this.addVehicleToSimulation(vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)], true);
        }
    }

    initializeDrones() {
        const droneTypes = ['traffic', 'emergency', 'patrol', 'surveillance'];
        const positions = [
            { x: 250, y: 180 }, { x: 550, y: 180 }, { x: 850, y: 180 },
            { x: 250, y: 380 }, { x: 550, y: 380 }, { x: 850, y: 380 }
        ];
        
        for (let i = 0; i < 6; i++) {
            this.addDroneToSimulation(droneTypes[Math.floor(Math.random() * droneTypes.length)], positions[i], true);
        }
        
        this.connectDronesToTowers();
    }

    initializeEmergencies() {
        this.emergencies = [
            {
                id: 'EMG-001',
                x: 580,
                y: 580,
                type: 'vehicle_collision',
                severity: 'moderate',
                respondingDrones: ['DRONE-3', 'DRONE-4'],
                active: true,
                pulseRadius: 20,
                detectedTime: Date.now()
            }
        ];
    }

    addVehicleToSimulation(type, isInitial = false) {
        const road = this.roads[Math.floor(Math.random() * this.roads.length)];
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545', '#D2BA4C'];
        
        const vehicle = {
            id: `VEH-${this.vehicles.length + 1}`,
            type: type,
            x: road.start.x + Math.random() * (road.end.x - road.start.x),
            y: road.start.y + Math.random() * (road.end.y - road.start.y),
            speed: 20 + Math.random() * 40,
            maxSpeed: type === 'motorcycle' ? 60 : type === 'car' ? 50 : type === 'truck' ? 35 : 40,
            direction: road.direction === 'horizontal' ? (Math.random() > 0.5 ? 1 : -1) : (Math.random() > 0.5 ? 1 : -1),
            roadDirection: road.direction,
            color: colors[Math.floor(Math.random() * colors.length)],
            currentRoad: road.id,
            size: type === 'motorcycle' ? 8 : type === 'car' ? 12 : type === 'truck' ? 20 : 16,
            stopped: false,
            stopTimer: 0
        };
        
        this.vehicles.push(vehicle);
        
        if (!isInitial) {
            this.addSystemMessage(`🚗 Added ${type} vehicle ${vehicle.id} to the simulation`, "success");
            this.updateStats();
        }
        
        return vehicle;
    }

    addDroneToSimulation(type, position = null, isInitial = false) {
        const pos = position || {
            x: 100 + Math.random() * (this.canvasWidth - 200),
            y: 100 + Math.random() * (this.canvasHeight - 200)
        };
        
        const drone = {
            id: `DRONE-${this.drones.length + 1}`,
            type: type,
            x: pos.x,
            y: pos.y,
            targetX: pos.x,
            targetY: pos.y,
            altitude: 100 + Math.random() * 50,
            speed: 2 + Math.random() * 2,
            battery: 60 + Math.random() * 40,
            mission: type,
            patrolRadius: 80 + Math.random() * 40,
            patrolCenter: { x: pos.x, y: pos.y },
            patrolAngle: Math.random() * Math.PI * 2,
            signalStrength: -50 - Math.random() * 30,
            dataTransmission: 120 + Math.random() * 40,
            status: 'active',
            connectedTower: null,
            propellerRotation: 0,
            isPatrolling: true
        };
        
        this.drones.push(drone);
        
        if (!isInitial) {
            this.connectDronesToTowers();
            this.addSystemMessage(`🚁 Added ${type} drone ${drone.id} to the simulation`, "success");
            this.updateStats();
        }
        
        return drone;
    }

    connectDronesToTowers() {
        // Clear existing connections
        this.cellularTowers.forEach(tower => {
            tower.connectedDrones = [];
        });
        
        this.drones.forEach(drone => {
            let closestTower = null;
            let closestDistance = Infinity;
            
            this.cellularTowers.forEach(tower => {
                const distance = Math.sqrt((drone.x - tower.x) ** 2 + (drone.y - tower.y) ** 2);
                if (distance < tower.range && distance < closestDistance) {
                    closestTower = tower;
                    closestDistance = distance;
                }
            });
            
            if (closestTower) {
                drone.connectedTower = closestTower.id;
                closestTower.connectedDrones.push(drone.id);
                drone.signalStrength = -50 - (closestDistance / closestTower.range) * 30;
            }
        });
    }

    setupEventListeners() {
        // Canvas interaction
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mousePos = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        });

        this.canvas.addEventListener('click', (e) => {
            this.handleCanvasClick(e);
        });

        // Vehicle Control buttons
        document.getElementById('addCarBtn')?.addEventListener('click', () => {
            this.addVehicleToSimulation('car');
        });
        
        document.getElementById('addTruckBtn')?.addEventListener('click', () => {
            this.addVehicleToSimulation('truck');
        });
        
        document.getElementById('addBusBtn')?.addEventListener('click', () => {
            this.addVehicleToSimulation('bus');
        });
        
        document.getElementById('addMotorcycleBtn')?.addEventListener('click', () => {
            this.addVehicleToSimulation('motorcycle');
        });
        
        document.getElementById('clearVehiclesBtn')?.addEventListener('click', () => {
            this.clearVehicles();
        });
        
        // Drone Control buttons
        document.getElementById('addDroneBtn')?.addEventListener('click', () => {
            const droneSelect = document.getElementById('droneTypeSelect');
            const type = droneSelect ? droneSelect.value : 'patrol';
            this.addDroneToSimulation(type);
        });
        
        document.getElementById('toggleDronePatrolBtn')?.addEventListener('click', () => {
            this.toggleDronePatrol();
        });
        
        // Simulation Control buttons
        document.getElementById('playPauseBtn')?.addEventListener('click', () => {
            this.toggleSimulation();
        });
        
        document.getElementById('resetBtn')?.addEventListener('click', () => {
            this.resetSimulation();
        });
        
        document.getElementById('optimizeTrafficBtn')?.addEventListener('click', () => {
            this.optimizeTraffic();
        });
        
        document.getElementById('manualOverrideBtn')?.addEventListener('click', () => {
            this.manualOverride();
        });
        
        // Speed control
        const speedSlider = document.getElementById('speedSlider');
        speedSlider?.addEventListener('input', (e) => {
            this.simulationSpeed = parseFloat(e.target.value);
            document.getElementById('speedValue').textContent = this.simulationSpeed + 'x';
            document.getElementById('speedDisplay').textContent = this.simulationSpeed + 'x';
            this.addSystemMessage(`⚡ Simulation speed changed to ${this.simulationSpeed}x`, "info");
        });
        
        // Emergency controls
        document.getElementById('emergencyBtn')?.addEventListener('click', () => {
            document.getElementById('emergencyModal').classList.remove('hidden');
        });
        
        document.getElementById('modalClose')?.addEventListener('click', () => {
            document.getElementById('emergencyModal').classList.add('hidden');
        });
        
        document.getElementById('triggerEmergencyBtn')?.addEventListener('click', () => {
            this.triggerEmergency();
        });
        
        // Clear feed button
        document.getElementById('clearFeedBtn')?.addEventListener('click', () => {
            this.clearSystemFeed();
        });
        
        // Close modal on escape or outside click
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.getElementById('emergencyModal')?.classList.add('hidden');
            }
        });
        
        document.getElementById('emergencyModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'emergencyModal') {
                document.getElementById('emergencyModal').classList.add('hidden');
            }
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.setupCanvas();
        });
    }

    handleCanvasClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Check if clicked on any entity for selection
        this.selectedEntity = null;
        
        // Check drones first (they're usually on top)
        for (let drone of this.drones) {
            const distance = Math.sqrt((x - drone.x) ** 2 + (y - drone.y) ** 2);
            if (distance < 15) {
                this.selectedEntity = { type: 'drone', entity: drone };
                this.updateSelectionInfo();
                this.addSystemMessage(`🚁 Selected drone ${drone.id} (${drone.type})`, "info");
                return;
            }
        }
        
        // Check vehicles
        for (let vehicle of this.vehicles) {
            const distance = Math.sqrt((x - vehicle.x) ** 2 + (y - vehicle.y) ** 2);
            if (distance < vehicle.size) {
                this.selectedEntity = { type: 'vehicle', entity: vehicle };
                this.updateSelectionInfo();
                this.addSystemMessage(`🚗 Selected vehicle ${vehicle.id} (${vehicle.type})`, "info");
                return;
            }
        }
        
        // Check traffic lights
        for (let light of this.trafficLights) {
            const distance = Math.sqrt((x - light.x) ** 2 + (y - light.y) ** 2);
            if (distance < 20) {
                this.selectedEntity = { type: 'trafficLight', entity: light };
                this.updateSelectionInfo();
                this.addSystemMessage(`🚦 Selected traffic light ${light.id} (${light.phase})`, "info");
                return;
            }
        }
        
        // Check cellular towers
        for (let tower of this.cellularTowers) {
            const distance = Math.sqrt((x - tower.x) ** 2 + (y - tower.y) ** 2);
            if (distance < 25) {
                this.selectedEntity = { type: 'tower', entity: tower };
                this.updateSelectionInfo();
                this.addSystemMessage(`📡 Selected cellular tower ${tower.id}`, "info");
                return;
            }
        }
        
        // If nothing selected, hide selection info
        this.hideSelectionInfo();
    }

    updateSelectionInfo() {
        const selectionInfo = document.getElementById('selectionInfo');
        const selectionDetails = document.getElementById('selectionDetails');
        
        if (!this.selectedEntity || !selectionInfo || !selectionDetails) return;
        
        const entity = this.selectedEntity.entity;
        const type = this.selectedEntity.type;
        
        selectionInfo.classList.remove('hidden');
        
        let detailsHTML = '';
        
        switch (type) {
            case 'drone':
                detailsHTML = `
                    <div class="detail-item">
                        <span class="detail-label">ID:</span>
                        <span class="detail-value">${entity.id}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Type:</span>
                        <span class="detail-value">${entity.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Battery:</span>
                        <span class="detail-value">${Math.floor(entity.battery)}%</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value">${entity.status}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Signal:</span>
                        <span class="detail-value">${Math.floor(entity.signalStrength)} dBm</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Tower:</span>
                        <span class="detail-value">${entity.connectedTower || 'None'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Mission:</span>
                        <span class="detail-value">${entity.mission}</span>
                    </div>
                `;
                break;
                
            case 'vehicle':
                detailsHTML = `
                    <div class="detail-item">
                        <span class="detail-label">ID:</span>
                        <span class="detail-value">${entity.id}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Type:</span>
                        <span class="detail-value">${entity.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Speed:</span>
                        <span class="detail-value">${Math.floor(entity.speed)} km/h</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value">${entity.stopped ? 'Stopped' : 'Moving'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Road:</span>
                        <span class="detail-value">${entity.currentRoad}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Direction:</span>
                        <span class="detail-value">${entity.roadDirection}</span>
                    </div>
                `;
                break;
                
            case 'trafficLight':
                detailsHTML = `
                    <div class="detail-item">
                        <span class="detail-label">ID:</span>
                        <span class="detail-value">${entity.id}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Phase:</span>
                        <span class="detail-value">${entity.phase.toUpperCase()}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Timer:</span>
                        <span class="detail-value">${Math.ceil(entity.timer)}s</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Max Timer:</span>
                        <span class="detail-value">${entity.maxTimer}s</span>
                    </div>
                `;
                break;
                
            case 'tower':
                detailsHTML = `
                    <div class="detail-item">
                        <span class="detail-label">ID:</span>
                        <span class="detail-value">${entity.id}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Bandwidth:</span>
                        <span class="detail-value">${entity.bandwidth}%</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Range:</span>
                        <span class="detail-value">${entity.range}m</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Connected:</span>
                        <span class="detail-value">${entity.connectedDrones.length} drones</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Data Rate:</span>
                        <span class="detail-value">${entity.dataRate} Mbps</span>
                    </div>
                `;
                break;
        }
        
        selectionDetails.innerHTML = detailsHTML;
    }

    hideSelectionInfo() {
        const selectionInfo = document.getElementById('selectionInfo');
        if (selectionInfo) {
            selectionInfo.classList.add('hidden');
        }
        this.selectedEntity = null;
    }

    clearVehicles() {
        this.vehicles = [];
        this.hideSelectionInfo();
        this.updateStats();
        this.addSystemMessage("🗑️ All vehicles cleared from simulation", "warning");
    }

    toggleDronePatrol() {
        let patrollingCount = 0;
        let activeCount = 0;
        
        this.drones.forEach(drone => {
            if (drone.isPatrolling) {
                drone.isPatrolling = false;
                drone.status = 'standby';
                activeCount++;
            } else {
                drone.isPatrolling = true;
                drone.status = 'active';
                patrollingCount++;
            }
        });
        
        if (patrollingCount > 0) {
            this.addSystemMessage(`🔄 ${patrollingCount} drones resumed patrol`, "success");
        } else {
            this.addSystemMessage(`⏸️ ${activeCount} drones set to standby`, "warning");
        }
    }

    toggleSimulation() {
        this.isRunning = !this.isRunning;
        const btn = document.getElementById('playPauseBtn');
        if (btn) {
            btn.textContent = this.isRunning ? '⏸️ Pause' : '▶️ Play';
            btn.className = this.isRunning ? 'btn btn--primary' : 'btn btn--outline';
        }
        
        if (this.isRunning) {
            this.startSimulation();
            this.addSystemMessage("▶️ Simulation resumed", "success");
        } else {
            this.addSystemMessage("⏸️ Simulation paused", "warning");
        }
    }

    resetSimulation() {
        this.vehicles = [];
        this.drones = [];
        this.emergencies = [];
        this.packetAnimations = [];
        this.animationTime = 0;
        this.frameCount = 0;
        this.hideSelectionInfo();
        
        this.initializeVehicles();
        this.initializeDrones();
        this.initializeEmergencies();
        this.updateStats();
        
        this.addSystemMessage("🔄 Simulation reset to initial state", "info");
    }

    optimizeTraffic() {
        let optimizedLights = 0;
        
        this.trafficLights.forEach(light => {
            const nearbyVehicles = this.vehicles.filter(v => {
                const distance = Math.sqrt((v.x - light.x) ** 2 + (v.y - light.y) ** 2);
                return distance < 80;
            });
            
            if (nearbyVehicles.length > 2 && light.phase === 'red') {
                light.phase = 'green';
                light.timer = 30;
                light.maxTimer = 30;
                light.type = light.phase;
                optimizedLights++;
            }
        });
        
        this.addSystemMessage(`🔄 Traffic optimization complete - ${optimizedLights} lights adjusted`, "success");
    }

    manualOverride() {
        this.trafficLights.forEach(light => {
            light.phase = 'green';
            light.timer = 60;
            light.maxTimer = 60;
            light.type = light.phase;
        });
        
        this.addSystemMessage("⚡ Manual override activated - All lights set to green", "warning");
    }

    triggerEmergency() {
        const typeSelect = document.getElementById('emergencyType');
        const severitySelect = document.getElementById('emergencySeverity');
        const locationInput = document.getElementById('emergencyLocation');
        
        const emergency = {
            id: `EMG-${this.emergencies.length + 1}`,
            x: 200 + Math.random() * (this.canvasWidth - 400),
            y: 200 + Math.random() * (this.canvasHeight - 400),
            type: typeSelect ? typeSelect.value : 'vehicle_collision',
            severity: severitySelect ? severitySelect.value : 'moderate',
            respondingDrones: [],
            active: true,
            pulseRadius: 20,
            detectedTime: Date.now()
        };
        
        // Assign nearest drones to respond
        const nearestDrones = this.drones
            .map(drone => ({
                drone: drone,
                distance: Math.sqrt((drone.x - emergency.x) ** 2 + (drone.y - emergency.y) ** 2)
            }))
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 2);
        
        nearestDrones.forEach(({ drone }) => {
            drone.status = 'emergency';
            drone.targetX = emergency.x;
            drone.targetY = emergency.y;
            emergency.respondingDrones.push(drone.id);
        });
        
        this.emergencies.push(emergency);
        this.updateStats();
        
        document.getElementById('emergencyModal')?.classList.add('hidden');
        this.addSystemMessage(`🚨 Emergency ${emergency.type.replace('_', ' ')} reported - ${nearestDrones.length} drones dispatched`, "emergency");
    }

    clearSystemFeed() {
        const feedContent = document.getElementById('feedContent');
        if (feedContent) {
            feedContent.innerHTML = '';
            this.addSystemMessage("🗑️ System feed cleared", "info");
        }
    }

    startSimulation() {
        if (this.isRunning) {
            this.animate();
        }
    }

    animate() {
        if (!this.isRunning) return;
        
        this.animationTime += 0.016 * this.simulationSpeed; // ~60 FPS
        this.frameCount++;
        
        this.update();
        this.render();
        
        requestAnimationFrame(() => this.animate());
        
        // Update stats every 60 frames (roughly every second)
        if (this.frameCount % 60 === 0) {
            this.updateStats();
            this.generateSystemMessage();
        }
        
        // Update selected entity info every 30 frames
        if (this.frameCount % 30 === 0 && this.selectedEntity) {
            this.updateSelectionInfo();
        }
    }

    update() {
        this.updateVehicles();
        this.updateDrones();
        this.updateTrafficLights();
        this.updatePacketAnimations();
        this.updateEmergencies();
    }

    updateVehicles() {
        this.vehicles.forEach(vehicle => {
            if (vehicle.stopped) {
                vehicle.stopTimer--;
                if (vehicle.stopTimer <= 0) {
                    vehicle.stopped = false;
                }
                return;
            }
            
            // Check for traffic light stops
            const nearbyLight = this.trafficLights.find(light => {
                const distance = Math.sqrt((vehicle.x - light.x) ** 2 + (vehicle.y - light.y) ** 2);
                return distance < 40 && light.phase === 'red';
            });
            
            if (nearbyLight && Math.random() < 0.9) {
                vehicle.stopped = true;
                vehicle.stopTimer = 30 + Math.random() * 60;
                return;
            }
            
            // Move vehicle
            const moveSpeed = vehicle.speed * this.simulationSpeed * 0.3;
            
            if (vehicle.roadDirection === 'horizontal') {
                vehicle.x += vehicle.direction * moveSpeed;
                
                // Wrap around screen
                if (vehicle.x > this.canvasWidth + 20) {
                    vehicle.x = -20;
                } else if (vehicle.x < -20) {
                    vehicle.x = this.canvasWidth + 20;
                }
                
                // Random lane changes
                if (Math.random() < 0.002) {
                    vehicle.y += (Math.random() - 0.5) * 15;
                }
            } else {
                vehicle.y += vehicle.direction * moveSpeed;
                
                if (vehicle.y > this.canvasHeight + 20) {
                    vehicle.y = -20;
                } else if (vehicle.y < -20) {
                    vehicle.y = this.canvasHeight + 20;
                }
                
                // Random lane changes
                if (Math.random() < 0.002) {
                    vehicle.x += (Math.random() - 0.5) * 15;
                }
            }
            
            // Random speed variations
            if (Math.random() < 0.01) {
                vehicle.speed = Math.max(10, Math.min(vehicle.maxSpeed, 
                    vehicle.speed + (Math.random() - 0.5) * 8));
            }
        });
    }

    updateDrones() {
        this.drones.forEach(drone => {
            // Update propeller rotation
            drone.propellerRotation += 0.5 * this.simulationSpeed;
            
            // Update battery (slowly decrease)
            if (Math.random() < 0.001) {
                drone.battery = Math.max(0, drone.battery - 0.1);
                if (drone.battery < 20) {
                    drone.status = 'low_battery';
                }
            }
            
            // Movement behavior based on status and patrol setting
            if (drone.isPatrolling && drone.status !== 'emergency') {
                switch (drone.status) {
                    case 'active':
                    case 'patrol':
                        // Circular patrol pattern
                        drone.patrolAngle += 0.015 * this.simulationSpeed;
                        drone.targetX = drone.patrolCenter.x + Math.cos(drone.patrolAngle) * drone.patrolRadius;
                        drone.targetY = drone.patrolCenter.y + Math.sin(drone.patrolAngle) * drone.patrolRadius;
                        break;
                        
                    case 'standby':
                        // Hover at current position
                        drone.targetX = drone.x + Math.sin(this.animationTime * 2) * 2;
                        drone.targetY = drone.y + Math.cos(this.animationTime * 2) * 2;
                        break;
                }
            } else if (drone.status === 'emergency') {
                // Move toward emergency target (targetX, targetY already set)
                // No change needed, just let it move to target
            } else {
                // Standby mode - minimal movement
                drone.targetX = drone.x + Math.sin(this.animationTime * 1.5) * 1;
                drone.targetY = drone.y + Math.cos(this.animationTime * 1.5) * 1;
            }
            
            // Move toward target
            const dx = drone.targetX - drone.x;
            const dy = drone.targetY - drone.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 3) {
                const moveX = (dx / distance) * drone.speed * this.simulationSpeed;
                const moveY = (dy / distance) * drone.speed * this.simulationSpeed;
                
                drone.x += moveX;
                drone.y += moveY;
            }
            
            // Keep drones within bounds
            drone.x = Math.max(30, Math.min(this.canvasWidth - 30, drone.x));
            drone.y = Math.max(30, Math.min(this.canvasHeight - 30, drone.y));
            
            // Update signal strength based on nearest tower
            this.updateDroneSignal(drone);
            
            // Generate packet animations occasionally
            if (Math.random() < 0.008 && drone.connectedTower) {
                this.createPacketAnimation(drone);
            }
        });
    }

    updateDroneSignal(drone) {
        let bestSignal = -100;
        let bestTower = null;
        
        this.cellularTowers.forEach(tower => {
            const distance = Math.sqrt((drone.x - tower.x) ** 2 + (drone.y - tower.y) ** 2);
            if (distance < tower.range) {
                const signal = -50 - (distance / tower.range) * 50;
                if (signal > bestSignal) {
                    bestSignal = signal;
                    bestTower = tower;
                }
            }
        });
        
        if (bestTower && drone.connectedTower !== bestTower.id) {
            // Remove from old tower
            if (drone.connectedTower) {
                const oldTower = this.cellularTowers.find(t => t.id === drone.connectedTower);
                if (oldTower) {
                    oldTower.connectedDrones = oldTower.connectedDrones.filter(id => id !== drone.id);
                }
            }
            
            // Connect to new tower
            drone.connectedTower = bestTower.id;
            bestTower.connectedDrones.push(drone.id);
            drone.signalStrength = bestSignal;
        }
    }

    updateTrafficLights() {
        this.trafficLights.forEach(light => {
            light.timer -= this.simulationSpeed * 0.5;
            
            if (light.timer <= 0) {
                // Cycle through phases
                switch (light.phase) {
                    case 'red':
                        light.phase = 'green';
                        light.timer = 25 + Math.random() * 10;
                        break;
                    case 'green':
                        light.phase = 'yellow';
                        light.timer = 5;
                        break;
                    case 'yellow':
                        light.phase = 'red';
                        light.timer = 30 + Math.random() * 10;
                        break;
                }
                light.maxTimer = light.timer;
                light.type = light.phase;
            }
        });
    }

    updatePacketAnimations() {
        this.packetAnimations = this.packetAnimations.filter(packet => {
            packet.progress += 0.025 * this.simulationSpeed;
            return packet.progress < 1;
        });
    }

    updateEmergencies() {
        this.emergencies.forEach(emergency => {
            // Pulse effect
            emergency.pulseRadius = 20 + Math.sin(this.animationTime * 6) * 10;
            
            // Check if drones have arrived
            const arrivedDrones = emergency.respondingDrones.filter(droneId => {
                const drone = this.drones.find(d => d.id === droneId);
                if (drone) {
                    const distance = Math.sqrt((drone.x - emergency.x) ** 2 + (drone.y - emergency.y) ** 2);
                    return distance < 40;
                }
                return false;
            });
            
            // Resolve emergency after some time with drones present
            if (arrivedDrones.length > 0 && Date.now() - emergency.detectedTime > 45000) {
                emergency.active = false;
                // Reset responding drones to patrol
                arrivedDrones.forEach(droneId => {
                    const drone = this.drones.find(d => d.id === droneId);
                    if (drone) {
                        drone.status = 'active';
                        drone.isPatrolling = true;
                    }
                });
                this.addSystemMessage(`✅ Emergency ${emergency.id} resolved - Drones returning to patrol`, "success");
            }
        });
        
        // Remove inactive emergencies
        this.emergencies = this.emergencies.filter(e => e.active);
    }

    createPacketAnimation(drone) {
        const tower = this.cellularTowers.find(t => t.id === drone.connectedTower);
        if (tower) {
            this.packetAnimations.push({
                fromX: tower.x,
                fromY: tower.y,
                toX: drone.x,
                toY: drone.y,
                progress: 0
            });
            tower.packets++;
        }
    }

    render() {
        // Clear canvas
        this.ctx.fillStyle = '#0F2A36';
        this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
        
        // Draw background grid
        this.drawGrid();
        
        // Draw road network
        this.drawRoads();
        
        // Draw communication ranges
        this.drawCommunicationRanges();
        
        // Draw cellular towers
        this.drawCellularTowers();
        
        // Draw traffic lights
        this.drawTrafficLights();
        
        // Draw vehicles
        this.drawVehicles();
        
        // Draw drones
        this.drawDrones();
        
        // Draw emergencies
        this.drawEmergencies();
        
        // Draw packet animations
        this.drawPacketAnimations();
        
        // Draw communication lines
        this.drawCommunicationLines();
        
        // Draw selection highlight
        this.drawSelection();
        
        // Draw HUD info
        this.drawHUD();
    }

    drawGrid() {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        this.ctx.lineWidth = 1;
        
        for (let x = 0; x < this.canvasWidth; x += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvasHeight);
            this.ctx.stroke();
        }
        
        for (let y = 0; y < this.canvasHeight; y += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvasWidth, y);
            this.ctx.stroke();
        }
    }

    drawRoads() {
        this.roads.forEach(road => {
            // Road surface
            this.ctx.strokeStyle = '#444444';
            this.ctx.lineWidth = 40;
            this.ctx.lineCap = 'round';
            this.ctx.beginPath();
            this.ctx.moveTo(road.start.x, road.start.y);
            this.ctx.lineTo(road.end.x, road.end.y);
            this.ctx.stroke();
            
            // Lane dividers
            this.ctx.strokeStyle = '#FFFFFF';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([10, 10]);
            this.ctx.beginPath();
            this.ctx.moveTo(road.start.x, road.start.y);
            this.ctx.lineTo(road.end.x, road.end.y);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
            
            // Crosswalks at intersections
            this.trafficLights.forEach(light => {
                const distToStart = Math.sqrt((light.x - road.start.x) ** 2 + (light.y - road.start.y) ** 2);
                const distToEnd = Math.sqrt((light.x - road.end.x) ** 2 + (light.y - road.end.y) ** 2);
                const roadLength = Math.sqrt((road.end.x - road.start.x) ** 2 + (road.end.y - road.start.y) ** 2);
                
                if (distToStart < 35 || distToEnd < 35 || (distToStart + distToEnd - roadLength < 10)) {
                    // Draw crosswalk
                    this.ctx.strokeStyle = '#FFFFFF';
                    this.ctx.lineWidth = 6;
                    this.ctx.setLineDash([4, 4]);
                    
                    if (road.direction === 'horizontal') {
                        this.ctx.beginPath();
                        this.ctx.moveTo(light.x - 25, light.y - 25);
                        this.ctx.lineTo(light.x - 25, light.y + 25);
                        this.ctx.stroke();
                        this.ctx.beginPath();
                        this.ctx.moveTo(light.x + 25, light.y - 25);
                        this.ctx.lineTo(light.x + 25, light.y + 25);
                        this.ctx.stroke();
                    } else {
                        this.ctx.beginPath();
                        this.ctx.moveTo(light.x - 25, light.y - 25);
                        this.ctx.lineTo(light.x + 25, light.y - 25);
                        this.ctx.stroke();
                        this.ctx.beginPath();
                        this.ctx.moveTo(light.x - 25, light.y + 25);
                        this.ctx.lineTo(light.x + 25, light.y + 25);
                        this.ctx.stroke();
                    }
                    
                    this.ctx.setLineDash([]);
                }
            });
        });
    }

    drawCommunicationRanges() {
        this.cellularTowers.forEach(tower => {
            this.ctx.strokeStyle = 'rgba(255, 193, 133, 0.15)';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([5, 5]);
            this.ctx.beginPath();
            this.ctx.arc(tower.x, tower.y, tower.range, 0, 2 * Math.PI);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
        });
    }

    drawCellularTowers() {
        this.cellularTowers.forEach(tower => {
            // Tower base
            this.ctx.fillStyle = '#FF8C42';
            this.ctx.fillRect(tower.x - 12, tower.y - 12, 24, 24);
            
            // Tower antenna
            this.ctx.strokeStyle = '#FF8C42';
            this.ctx.lineWidth = 4;
            this.ctx.beginPath();
            this.ctx.moveTo(tower.x, tower.y - 12);
            this.ctx.lineTo(tower.x, tower.y - 35);
            this.ctx.stroke();
            
            // Signal strength indicator
            const usageColor = tower.bandwidth > 70 ? '#B4413C' : tower.bandwidth > 50 ? '#FFC185' : '#1FB8CD';
            this.ctx.fillStyle = usageColor;
            this.ctx.beginPath();
            this.ctx.arc(tower.x + 15, tower.y - 15, 6, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Label
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.font = '12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(tower.id, tower.x, tower.y + 40);
            this.ctx.fillText(`${tower.bandwidth}%`, tower.x, tower.y + 55);
        });
    }

    drawTrafficLights() {
        this.trafficLights.forEach(light => {
            // Intersection base
            this.ctx.fillStyle = '#666666';
            this.ctx.fillRect(light.x - 18, light.y - 18, 36, 36);
            
            // Traffic light colors
            const colors = {
                red: '#DC3545',
                yellow: '#FFC107',
                green: '#28A745'
            };
            
            // Main light
            this.ctx.fillStyle = colors[light.phase];
            this.ctx.beginPath();
            this.ctx.arc(light.x, light.y, 14, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Glow effect
            this.ctx.shadowColor = colors[light.phase];
            this.ctx.shadowBlur = 20;
            this.ctx.beginPath();
            this.ctx.arc(light.x, light.y, 14, 0, 2 * Math.PI);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
            
            // Timer display
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.font = 'bold 11px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(Math.ceil(light.timer), light.x, light.y + 4);
            
            // Light ID
            this.ctx.font = '10px Arial';
            this.ctx.fillText(light.id, light.x, light.y + 40);
        });
    }

    drawVehicles() {
        this.vehicles.forEach(vehicle => {
            this.ctx.save();
            this.ctx.translate(vehicle.x, vehicle.y);
            
            // Vehicle body
            this.ctx.fillStyle = vehicle.color;
            
            if (vehicle.type === 'car') {
                this.ctx.fillRect(-6, -4, 12, 8);
                this.ctx.fillStyle = '#333';
                this.ctx.fillRect(-4, -2, 8, 4); // windshield
            } else if (vehicle.type === 'truck') {
                this.ctx.fillRect(-10, -6, 20, 12);
                this.ctx.fillStyle = '#333';
                this.ctx.fillRect(-6, -4, 12, 8); // cab
            } else if (vehicle.type === 'bus') {
                this.ctx.fillRect(-8, -5, 16, 10);
                this.ctx.fillStyle = '#333';
                this.ctx.fillRect(-6, -3, 12, 6); // windows
            } else if (vehicle.type === 'motorcycle') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, 4, 0, 2 * Math.PI);
                this.ctx.fill();
            }
            
            // Speed indicator (small line)
            if (vehicle.speed > 25 && !vehicle.stopped) {
                this.ctx.strokeStyle = vehicle.color;
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.moveTo(-vehicle.size - 5, 0);
                this.ctx.lineTo(-vehicle.size - 10, 0);
                this.ctx.stroke();
            }
            
            // Stopped indicator
            if (vehicle.stopped) {
                this.ctx.fillStyle = '#DC3545';
                this.ctx.beginPath();
                this.ctx.arc(-vehicle.size - 8, -vehicle.size - 8, 3, 0, 2 * Math.PI);
                this.ctx.fill();
            }
            
            this.ctx.restore();
        });
    }

    drawDrones() {
        this.drones.forEach(drone => {
            this.ctx.save();
            this.ctx.translate(drone.x, drone.y);
            
            // Drone body color based on type
            const colors = {
                traffic: '#1FB8CD',
                emergency: '#DC3545',
                patrol: '#28A745',
                surveillance: '#6F42C1'
            };
            
            // Main body
            this.ctx.fillStyle = colors[drone.type] || '#1FB8CD';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, 10, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Propellers (animated)
            this.ctx.strokeStyle = '#666666';
            this.ctx.lineWidth = 3;
            for (let i = 0; i < 4; i++) {
                const angle = (i * Math.PI / 2) + drone.propellerRotation;
                const propX = Math.cos(angle) * 15;
                const propY = Math.sin(angle) * 15;
                
                this.ctx.beginPath();
                this.ctx.arc(propX, propY, 3, 0, 2 * Math.PI);
                this.ctx.stroke();
            }
            
            // Battery indicator
            const batteryWidth = 20;
            const batteryHeight = 4;
            const batteryX = -batteryWidth / 2;
            const batteryY = 18;
            
            this.ctx.strokeStyle = '#FFFFFF';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(batteryX, batteryY, batteryWidth, batteryHeight);
            
            const batteryFill = (drone.battery / 100) * batteryWidth;
            this.ctx.fillStyle = drone.battery > 50 ? '#28A745' : 
                               drone.battery > 20 ? '#FFC107' : '#DC3545';
            this.ctx.fillRect(batteryX, batteryY, batteryFill, batteryHeight);
            
            // Status indicator
            const statusColors = {
                active: '#28A745',
                patrol: '#17A2B8',
                emergency: '#DC3545',
                standby: '#6C757D',
                low_battery: '#FFC107'
            };
            
            this.ctx.fillStyle = statusColors[drone.status] || '#28A745';
            this.ctx.beginPath();
            this.ctx.arc(12, -12, 4, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Drone ID
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.font = '10px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(drone.id, 0, -18);
            
            // Mission text
            this.ctx.font = '8px Arial';
            this.ctx.fillText(drone.mission, 0, 35);
            
            this.ctx.restore();
        });
    }

    drawEmergencies() {
        this.emergencies.forEach(emergency => {
            // Pulsing emergency circle
            this.ctx.fillStyle = 'rgba(220, 53, 69, 0.3)';
            this.ctx.beginPath();
            this.ctx.arc(emergency.x, emergency.y, emergency.pulseRadius, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Emergency icon
            this.ctx.fillStyle = '#DC3545';
            this.ctx.beginPath();
            this.ctx.arc(emergency.x, emergency.y, 15, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Emergency symbol
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.font = 'bold 18px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('!', emergency.x, emergency.y + 6);
            
            // Type label
            this.ctx.font = '10px Arial';
            this.ctx.fillText(emergency.type.toUpperCase().replace('_', ' '), emergency.x, emergency.y + 40);
        });
    }

    drawPacketAnimations() {
        this.packetAnimations.forEach(packet => {
            const x = packet.fromX + (packet.toX - packet.fromX) * packet.progress;
            const y = packet.fromY + (packet.toY - packet.fromY) * packet.progress;
            
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.globalAlpha = 0.8 * (1 - packet.progress);
            this.ctx.beginPath();
            this.ctx.arc(x, y, 3, 0, 2 * Math.PI);
            this.ctx.fill();
            this.ctx.globalAlpha = 1;
        });
    }

    drawCommunicationLines() {
        this.drones.forEach(drone => {
            if (drone.connectedTower) {
                const tower = this.cellularTowers.find(t => t.id === drone.connectedTower);
                if (tower) {
                    const strength = Math.abs(drone.signalStrength);
                    const opacity = Math.max(0.2, 1 - (strength - 50) / 50);
                    const color = strength < 60 ? '#28A745' : strength < 80 ? '#FFC107' : '#DC3545';
                    
                    this.ctx.strokeStyle = color;
                    this.ctx.globalAlpha = opacity;
                    this.ctx.lineWidth = 2;
                    this.ctx.setLineDash([3, 3]);
                    this.ctx.beginPath();
                    this.ctx.moveTo(tower.x, tower.y);
                    this.ctx.lineTo(drone.x, drone.y);
                    this.ctx.stroke();
                    this.ctx.setLineDash([]);
                    this.ctx.globalAlpha = 1;
                }
            }
        });
    }

    drawSelection() {
        if (this.selectedEntity) {
            const entity = this.selectedEntity.entity;
            this.ctx.strokeStyle = '#FFD700';
            this.ctx.lineWidth = 3;
            this.ctx.setLineDash([5, 5]);
            this.ctx.beginPath();
            this.ctx.arc(entity.x, entity.y, 30, 0, 2 * Math.PI);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
        }
    }

    drawHUD() {
        // System info overlay
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(10, 10, 180, 90);
        
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Simulation Speed: ${this.simulationSpeed}x`, 15, 30);
        this.ctx.fillText(`Vehicles: ${this.vehicles.length}`, 15, 45);
        this.ctx.fillText(`Drones: ${this.drones.length}`, 15, 60);
        this.ctx.fillText(`Emergencies: ${this.emergencies.length}`, 15, 75);
        this.ctx.fillText(`Frame: ${this.frameCount}`, 15, 90);
    }

    updateStats() {
        this.stats = {
            vehicleCount: this.vehicles.length,
            droneCount: this.drones.length,
            avgSpeed: this.vehicles.length > 0 ? 
                Math.floor(this.vehicles.reduce((sum, v) => sum + v.speed, 0) / this.vehicles.length) : 0,
            emergencyCount: this.emergencies.length,
            networkHealth: Math.floor(95 + Math.random() * 5)
        };
        
        // Update UI elements
        document.getElementById('vehicleCount').textContent = this.stats.vehicleCount;
        document.getElementById('droneCount').textContent = this.stats.droneCount;
        document.getElementById('trafficLightCount').textContent = this.trafficLights.length;
        document.getElementById('avgSpeed').textContent = this.stats.avgSpeed;
        document.getElementById('emergencyCount').textContent = this.stats.emergencyCount;
        document.getElementById('networkStatus').textContent = this.stats.networkHealth + '%';
        
        // Update flow rate and congestion
        const flowRate = Math.floor(180 + Math.random() * 120);
        const congestionLevels = ['Low', 'Moderate', 'High'];
        const congestionLevel = congestionLevels[Math.floor(Math.random() * congestionLevels.length)];
        
        const flowRateEl = document.getElementById('flowRate');
        if (flowRateEl) flowRateEl.textContent = flowRate + ' veh/h';
        
        const congestionEl = document.getElementById('congestionLevel');
        if (congestionEl) {
            congestionEl.textContent = congestionLevel;
            congestionEl.className = congestionLevel === 'Low' ? 'metric-value status--success' :
                                   congestionLevel === 'High' ? 'metric-value status--error' :
                                   'metric-value status--warning';
        }
        
        // Update response time
        const responseTime = (2.8 + Math.random() * 1.2).toFixed(1);
        const responseEl = document.getElementById('responseTime');
        if (responseEl) responseEl.textContent = responseTime + ' min';
        
        // Update system uptime
        const uptime = (99.5 + Math.random() * 0.5).toFixed(1);
        const uptimeEl = document.getElementById('systemUptime');
        if (uptimeEl) uptimeEl.textContent = uptime + '%';
    }

    generateSystemMessage() {
        const messages = [
            "🚁 Drone patrol patterns optimized successfully",
            "🚗 Vehicle flow analysis completed - traffic smooth",
            "📡 Network connectivity at optimal levels",
            "🚦 Traffic light synchronization updated",
            "📊 Data processing efficiency at 98.5%",
            "🌐 All communication towers operational",
            "⚡ Emergency response systems fully active",
            "🔄 AI traffic optimization algorithms running",
            "📈 System performance metrics within normal range",
            "🛰️ Satellite connectivity established",
            "🚨 Emergency protocols ready and standby",
            "🔧 Predictive maintenance checks completed",
            "📍 GPS positioning accuracy confirmed",
            "⚙️ System self-diagnostics passed",
            "🔒 Security protocols active and monitoring"
        ];
        
        const types = ['info', 'success'];
        const message = messages[Math.floor(Math.random() * messages.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        
        // Only generate message 30% of the time to avoid spam
        if (Math.random() < 0.3) {
            this.addSystemMessage(message, type);
        }
    }

    addSystemMessage(message, type = 'info') {
        const feedContent = document.getElementById('feedContent');
        if (!feedContent) return;
        
        const messageEl = document.createElement('div');
        messageEl.className = `feed-message ${type} slide-in`;
        
        const timestamp = new Date().toLocaleTimeString();
        messageEl.innerHTML = `
            <div class="feed-timestamp">${timestamp}</div>
            <div class="feed-text">${message}</div>
        `;
        
        feedContent.insertBefore(messageEl, feedContent.firstChild);
        
        // Keep only last 25 messages
        while (feedContent.children.length > 25) {
            feedContent.removeChild(feedContent.lastChild);
        }
        
        // Auto-scroll to top
        feedContent.scrollTop = 0;
    }
}

// Initialize the traffic simulation system
document.addEventListener('DOMContentLoaded', () => {
    new TrafficSimulationSystem();
});