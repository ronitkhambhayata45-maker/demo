document.addEventListener('DOMContentLoaded', () => {
    const cartBtn = document.getElementById('cartBtn');
    let cartCount = 0;

    // Add to cart functionality
    const sizeBtns = document.querySelectorAll('.size-btn');
    
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent any parent clicks
            cartCount++;
            cartBtn.textContent = `CART (${cartCount})`;
            
            // Visual feedback
            const originalText = btn.textContent;
            btn.textContent = '✓';
            btn.style.backgroundColor = 'var(--accent-pink)';
            btn.style.color = '#fff';
            
            // Flash the cart button
            cartBtn.style.backgroundColor = 'var(--accent-green)';
            cartBtn.style.color = 'var(--bg-color)';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
                
                cartBtn.style.backgroundColor = '';
                cartBtn.style.color = '';
            }, 1000);
        });
    });

    // Parallax effect on blobs
    const blobs = document.querySelectorAll('.blob');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (window.innerWidth / 2 - e.pageX) / speed;
            const yOffset = (window.innerHeight / 2 - e.pageY) / speed;
            
            blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });

    // Filter pill interactions
    const pills = document.querySelectorAll('.pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            
            // Just a visual flash on the grid to simulate filtering
            const grid = document.querySelector('.product-grid');
            grid.style.opacity = '0.5';
            setTimeout(() => {
                grid.style.opacity = '1';
            }, 300);
        });
    });

    // 3D Tilt Effect on Product Cards
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.transition = 'none';
            card.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease';
            card.style.zIndex = '1';
        });
    });

    // Graffiti Mode Feature
    const graffitiToggle = document.getElementById('graffitiToggle');
    const canvas = document.getElementById('graffitiCanvas');
    if(canvas && graffitiToggle) {
        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        let isGraffitiMode = false;
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        graffitiToggle.addEventListener('click', () => {
            isGraffitiMode = !isGraffitiMode;
            document.body.classList.toggle('spray-mode', isGraffitiMode);
            graffitiToggle.classList.toggle('active', isGraffitiMode);
            if(isGraffitiMode) {
                graffitiToggle.innerHTML = '<span class="icon">🛑</span> STOP SPRAYING';
            } else {
                graffitiToggle.innerHTML = '<span class="icon">🖍️</span> GRAFFITI MODE';
            }
        });

        const drawSpray = (x, y) => {
            if(!isDrawing || !isGraffitiMode) return;
            // Adjust for canvas position if not perfectly matching window
            const rect = canvas.getBoundingClientRect();
            const canvasX = x - rect.left;
            const canvasY = y - rect.top;
            
            const density = 50;
            const radius = 25;
            ctx.fillStyle = '#ccff00';
            for(let i = 0; i < density; i++) {
                const offsetX = (Math.random() - 0.5) * radius * 2;
                const offsetY = (Math.random() - 0.5) * radius * 2;
                if(offsetX*offsetX + offsetY*offsetY <= radius*radius) {
                    ctx.fillRect(canvasX + offsetX, canvasY + offsetY, 2, 2);
                }
            }
        };

        canvas.addEventListener('mousedown', (e) => {
            if(isGraffitiMode) {
                isDrawing = true;
                drawSpray(e.clientX, e.clientY);
            }
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if(isDrawing && isGraffitiMode) {
                drawSpray(e.clientX, e.clientY);
            }
        });
        
        window.addEventListener('mouseup', () => {
            isDrawing = false;
        });
    }

    // Hype Meter Game Logic
    const hypeBtn = document.getElementById('hypeBtn');
    const hypeBar = document.getElementById('hypeBar');
    const hypeWidget = document.getElementById('hypeWidget');
    const hypeReward = document.getElementById('hypeReward');
    
    if(hypeBtn && hypeBar && hypeWidget && hypeReward) {
        let hypeLevel = 0;
        let hypeWon = false;
        
        hypeBtn.addEventListener('click', () => {
            if(hypeWon) return;
            hypeLevel += 8; // amount per click
            if(hypeLevel > 100) hypeLevel = 100;
            hypeBar.style.width = `${hypeLevel}%`;
            
            // Random subtle shake effect on click
            hypeWidget.style.transform = `translate(${(Math.random()-0.5)*10}px, ${(Math.random()-0.5)*10}px)`;
            setTimeout(() => {
                if(!hypeWidget.classList.contains('intense-shake')) {
                    hypeWidget.style.transform = 'translate(0, 0)';
                }
            }, 50);

            // Win condition
            if(hypeLevel >= 100) {
                hypeWon = true;
                hypeBtn.style.display = 'none';
                hypeReward.style.display = 'block';
                hypeWidget.classList.add('intense-shake');
                document.querySelector('.hype-header').textContent = 'HYPE MAXED!';
                document.querySelector('.hype-subtitle').textContent = 'YOU UNLOCKED IT';
            }
        });

        // Decay timer (constantly drains the hype bar)
        setInterval(() => {
            if(hypeWon) return;
            if(hypeLevel > 0) {
                hypeLevel -= 1.5; // decay rate
                if(hypeLevel < 0) hypeLevel = 0;
                hypeBar.style.width = `${hypeLevel}%`;
            }
        }, 100);
    }

    // --- 3D Theme Element Setup (Three.js) ---
    const init3DElement = () => {
        const container = document.getElementById('threejs-container');
        if (!container) return;

        const scene = new THREE.Scene();
        
        // Camera setup
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 25;
        
        // Renderer setup with transparent background
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Core Theme Object - A spinning TorusKnot
        const geometry = new THREE.TorusKnotGeometry(9, 2.5, 120, 16);
        
        // Neon Green Wireframe
        const materialGreen = new THREE.MeshBasicMaterial({ 
            color: 0xccff00, 
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });
        const meshGreen = new THREE.Mesh(geometry, materialGreen);
        scene.add(meshGreen);

        // Neon Pink Wireframe (slightly larger for glitch effect)
        const materialPink = new THREE.MeshBasicMaterial({ 
            color: 0xff007f, 
            wireframe: true,
            transparent: true,
            opacity: 0.4
        });
        const meshPink = new THREE.Mesh(geometry, materialPink);
        meshPink.scale.set(1.02, 1.02, 1.02);
        scene.add(meshPink);

        // Add 3D mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX - windowHalfX) * 0.001;
            mouseY = (event.clientY - windowHalfY) * 0.001;
        });

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate);

            // Base rotation
            meshGreen.rotation.x += 0.005;
            meshGreen.rotation.y += 0.01;

            meshPink.rotation.x -= 0.007;
            meshPink.rotation.y -= 0.008;

            // Interactive rotation based on mouse
            targetX = mouseX * 2;
            targetY = mouseY * 2;
            
            meshGreen.rotation.y += 0.05 * (targetX - meshGreen.rotation.y);
            meshGreen.rotation.x += 0.05 * (targetY - meshGreen.rotation.x);
            
            meshPink.rotation.y += 0.05 * (targetX - meshPink.rotation.y);
            meshPink.rotation.x += 0.05 * (targetY - meshPink.rotation.x);

            renderer.render(scene, camera);
        };

        animate();

        // Handle Resize
        window.addEventListener('resize', () => {
            if(!container) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });
    };

    // Initialize if THREE is available
    if (typeof THREE !== 'undefined') {
        init3DElement();
    }
});
