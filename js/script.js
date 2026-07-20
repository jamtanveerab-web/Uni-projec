// ========== DATA MODELS ==========

// Cars data - 18 premium cars
const carsData = [
    { id: 1, name: "AERO GT-R", price: "$89,990", desc: "Biturbo V8, 620hp, 0-100 in 3.2s", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop" },
    { id: 2, name: "NOVA ELECTRA", price: "$72,500", desc: "All-electric 450mi range, AWD, futuristic cockpit", img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop" },
    { id: 3, name: "STELLAR SPORT", price: "$64,200", desc: "Hybrid performance, carbon fiber accents", img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop" },
    { id: 4, name: "THUNDER V12", price: "$149,990", desc: "V12 engine, 750hp, top speed 220mph", img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&h=400&fit=crop" },
    { id: 5, name: "NEBULA COUPE", price: "$95,300", desc: "Twin-turbo V6, 540hp, luxury interior", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d5?w=600&h=400&fit=crop" },
    { id: 6, name: "ORION GT", price: "$112,800", desc: "Supercharged V8, 680hp, carbon ceramic brakes", img: "https://images.unsplash.com/photo-1603584173870-7eabba1da401?w=600&h=400&fit=crop" },
    { id: 7, name: "ZENITH EVO", price: "$78,400", desc: "Plug-in hybrid, 500hp, 40mi electric range", img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop" },
    { id: 8, name: "PHANTOM X", price: "$199,999", desc: "Limited edition, V10, 800hp, carbon fiber body", img: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&h=400&fit=crop" },
    { id: 9, name: "VELOCITY R", price: "$67,750", desc: "Turbocharged inline-4, 350hp, track ready", img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&h=400&fit=crop" },
    { id: 10, name: "EMERALD S", price: "$84,200", desc: "Luxury sedan, V8 hybrid, 480hp", img: "https://images.unsplash.com/photo-1626668850822-7f39e1b672b6?w=600&h=400&fit=crop" },
    { id: 11, name: "RAVEN RS", price: "$134,500", desc: "AWD, 620hp, adaptive suspension", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop" },
    { id: 12, name: "SOLAR FLARE", price: "$58,990", desc: "Convertible, 2.0L turbo, 300hp", img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop" },
    { id: 13, name: "INFINITY GTS", price: "$107,300", desc: "Bi-turbo V6, 520hp, 0-100 in 3.8s", img: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=600&h=400&fit=crop" },
    { id: 14, name: "HORIZON EV", price: "$82,400", desc: "Full electric, 400mi range, 0-100 in 3.5s", img: "https://images.unsplash.com/photo-1629666452882-2ed7d6e174f8?w=600&h=400&fit=crop" },
    { id: 15, name: "DYNASTY V8", price: "$156,750", desc: "Naturally aspirated V8, 580hp, RWD", img: "https://images.unsplash.com/photo-1578623995861-5d7a0c512fcb?w=600&h=400&fit=crop" },
    { id: 16, name: "COMET GT", price: "$71,200", desc: "Lightweight coupe, 400hp, track focused", img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop" },
    { id: 17, name: "AURORA SPORT", price: "$93,600", desc: "AWD hybrid, 490hp, panoramic roof", img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop" },
    { id: 18, name: "TITANIUM XR", price: "$188,400", desc: "Twin-turbo V12, 850hp, luxury hypercar", img: "https://images.unsplash.com/photo-1592198084033-ade902d5248c?w=600&h=400&fit=crop" }
];

// Spare parts data - 24 parts with discounts
const partsData = [
    { id: 101, name: "Performance Brake Pads", price: 149.99, originalPrice: 199.99, discount: 25, stock: true, icon: "🛞", img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop", category: "Brakes" },
    { id: 102, name: "Premium Oil Filter", price: 29.99, originalPrice: 39.99, discount: 25, stock: true, icon: "🔧", img: "https://images.unsplash.com/photo-1622995730432-b49349ac02a2?w=400&h=300&fit=crop", category: "Engine" },
    { id: 103, name: "Ceramic Coated Rotors", price: 299.00, originalPrice: 399.00, discount: 25, stock: true, icon: "⚙️", img: "https://images.unsplash.com/photo-1557162231-e67f7e728137?w=400&h=300&fit=crop", category: "Brakes" },
    { id: 104, name: "High-Flow Air Intake", price: 189.50, originalPrice: 249.99, discount: 24, stock: true, icon: "🌬️", img: "https://images.unsplash.com/photo-1568605117036-5fe5e7fa0ac7?w=400&h=300&fit=crop", category: "Performance" },
    { id: 105, name: "LED Headlight Kit", price: 79.99, originalPrice: 119.99, discount: 33, stock: true, icon: "💡", img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&h=300&fit=crop", category: "Lighting" },
    { id: 106, name: "Turbocharger Kit", price: 899.00, originalPrice: 1299.00, discount: 31, stock: true, icon: "🌀", img: "https://images.unsplash.com/photo-1581092335871-4c4a4fd1c93b?w=400&h=300&fit=crop", category: "Performance" },
    { id: 107, name: "Sport Exhaust System", price: 459.99, originalPrice: 649.99, discount: 29, stock: true, icon: "🔊", img: "https://images.unsplash.com/photo-1594235486223-4ac1ff784cec?w=400&h=300&fit=crop", category: "Exhaust" },
    { id: 108, name: "Carbon Fiber Spoiler", price: 349.99, originalPrice: 499.99, discount: 30, stock: true, icon: "🛫", img: "https://images.unsplash.com/photo-1600289031464-2d47f766ddbc?w=400&h=300&fit=crop", category: "Exterior" },
    { id: 109, name: "Racing Clutch Kit", price: 529.99, originalPrice: 699.99, discount: 24, stock: true, icon: "⚡", img: "https://images.unsplash.com/photo-1581091012182-3d6c2d6b0b9e?w=400&h=300&fit=crop", category: "Transmission" },
    { id: 110, name: "Performance Chip Tuner", price: 399.99, originalPrice: 549.99, discount: 27, stock: true, icon: "💻", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop", category: "Electronics" },
    { id: 111, name: "Cold Air Intake System", price: 249.99, originalPrice: 349.99, discount: 29, stock: true, icon: "🌪️", img: "https://images.unsplash.com/photo-1568318167877-307f3016e89f?w=400&h=300&fit=crop", category: "Performance" },
    { id: 112, name: "Coilover Suspension Kit", price: 799.99, originalPrice: 1099.99, discount: 27, stock: true, icon: "🏎️", img: "https://images.unsplash.com/photo-1562852228-aad6f0f94847?w=400&h=300&fit=crop", category: "Suspension" },
    { id: 113, name: "Radiator Cooling Fan", price: 89.99, originalPrice: 129.99, discount: 31, stock: true, icon: "❄️", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop", category: "Cooling" },
    { id: 114, name: "Stainless Steel Brake Lines", price: 119.99, originalPrice: 169.99, discount: 29, stock: true, icon: "🔗", img: "https://images.unsplash.com/photo-1557162231-e67f7e728137?w=400&h=300&fit=crop", category: "Brakes" },
    { id: 115, name: "Spark Plugs (Set of 6)", price: 49.99, originalPrice: 69.99, discount: 29, stock: true, icon: "⚡", img: "https://images.unsplash.com/photo-1568318167877-307f3016e89f?w=400&h=300&fit=crop", category: "Engine" },
    { id: 116, name: "Performance Ignition Coils", price: 179.99, originalPrice: 249.99, discount: 28, stock: true, icon: "🔥", img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop", category: "Engine" },
    { id: 117, name: "Short Shifter Kit", price: 159.99, originalPrice: 229.99, discount: 30, stock: true, icon: "🎮", img: "https://images.unsplash.com/photo-1581091012182-3d6c2d6b0b9e?w=400&h=300&fit=crop", category: "Transmission" },
    { id: 118, name: "Strut Tower Bar", price: 129.99, originalPrice: 179.99, discount: 28, stock: true, icon: "📐", img: "https://images.unsplash.com/photo-1562852228-aad6f0f94847?w=400&h=300&fit=crop", category: "Suspension" },
    { id: 119, name: "Oil Catch Can Kit", price: 89.99, originalPrice: 129.99, discount: 31, stock: true, icon: "🛢️", img: "https://images.unsplash.com/photo-1622995730432-b49349ac02a2?w=400&h=300&fit=crop", category: "Engine" },
    { id: 120, name: "LED Fog Lights", price: 59.99, originalPrice: 89.99, discount: 33, stock: true, icon: "💡", img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&h=300&fit=crop", category: "Lighting" },
    { id: 121, name: "Carbon Fiber Mirror Caps", price: 79.99, originalPrice: 119.99, discount: 33, stock: true, icon: "🪞", img: "https://images.unsplash.com/photo-1600289031464-2d47f766ddbc?w=400&h=300&fit=crop", category: "Exterior" },
    { id: 122, name: "Polyurethane Bushings Kit", price: 149.99, originalPrice: 199.99, discount: 25, stock: true, icon: "🔩", img: "https://images.unsplash.com/photo-1562852228-aad6f0f94847?w=400&h=300&fit=crop", category: "Suspension" },
    { id: 123, name: "Blow-Off Valve", price: 199.99, originalPrice: 279.99, discount: 29, stock: true, icon: "💨", img: "https://images.unsplash.com/photo-1581092335871-4c4a4fd1c93b?w=400&h=300&fit=crop", category: "Performance" },
    { id: 124, name: "Aluminum Radiator", price: 349.99, originalPrice: 499.99, discount: 30, stock: true, icon: "🌡️", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop", category: "Cooling" }
];

// Team members data
const teamMembers = [
    { name: "Ayesha Khan", role: "Chief Operating Officer", desc: "Drives operational strategy and global logistics.", avatar: "👩‍💼", social: { linkedin: "#", twitter: "#" } },
    { name: "Rahul Mehta", role: "Head of Sales", desc: "15+ years in luxury automobile sales.", avatar: "📈", social: { linkedin: "#", twitter: "#" } },
    { name: "Sophia Martinez", role: "Engineering Director", desc: "Leads quality assurance & technical innovation.", avatar: "🔧", social: { linkedin: "#", twitter: "#" } },
    { name: "James O'Connor", role: "Parts Supply Manager", desc: "Global sourcing & inventory optimization.", avatar: "📦", social: { linkedin: "#", twitter: "#" } },
    { name: "Li Wei Chen", role: "Lead Product Designer", desc: "Crafting immersive experiences & UI.", avatar: "🎨", social: { linkedin: "#", twitter: "#" } },
    { name: "Nadia Bouazizi", role: "Customer Experience Head", desc: "Ensures premium support & satisfaction.", avatar: "🤝", social: { linkedin: "#", twitter: "#" } },
    { name: "Elena Rossi", role: "Marketing Director", desc: "Brand storytelling & digital campaigns.", avatar: "📢", social: { linkedin: "#", twitter: "#" } },
    { name: "Carlos Mendez", role: "Senior Mechanic", desc: "Master technician & quality inspector.", avatar: "🔩", social: { linkedin: "#", twitter: "#" } },
    { name: "Priya Sharma", role: "Finance Controller", desc: "Manages financial planning & analysis.", avatar: "💰", social: { linkedin: "#", twitter: "#" } },
    { name: "David Kim", role: "R&D Specialist", desc: "Researches next-gen auto parts.", avatar: "⚡", social: { linkedin: "#", twitter: "#" } },
    { name: "Fatima Al-Mansoori", role: "Sustainability Lead", desc: "Eco-friendly initiatives & green logistics.", avatar: "🌱", social: { linkedin: "#", twitter: "#" } },
    { name: "Lucas Wagner", role: "IT & Security Officer", desc: "Digital infrastructure & website security.", avatar: "🛡️", social: { linkedin: "#", twitter: "#" } },
    { name: "Mei Ling Zhang", role: "HR Generalist", desc: "Team culture & talent acquisition.", avatar: "👥", social: { linkedin: "#", twitter: "#" } },
    { name: "Omar Farooq", role: "Logistics Coordinator", desc: "Warehouse and delivery optimization.", avatar: "🚚", social: { linkedin: "#", twitter: "#" } }
];

// Cart array
let cart = [];

// ========== HELPER FUNCTIONS ==========

function loadCart() {
    const saved = localStorage.getItem("autosphere_cart");
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch(e) { 
            cart = []; 
        }
    } else {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem("autosphere_cart", JSON.stringify(cart));
}

function showTempToast(msg) {
    let toast = document.getElementById("tempToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "tempToast";
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    setTimeout(() => {
        toast.style.opacity = "0";
    }, 2000);
}

function addToCart(part) {
    const existing = cart.find(item => item.id === part.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ 
            id: part.id, 
            name: part.name, 
            price: part.price, 
            quantity: 1 
        });
    }
    saveCart();
    renderCartUI();
    showTempToast(`✓ ${part.name} added to cart`);
}

function updateCartItemQuantity(id, delta) {
    const idx = cart.findIndex(item => item.id === id);
    if (idx !== -1) {
        const newQty = cart[idx].quantity + delta;
        if (newQty <= 0) {
            cart.splice(idx, 1);
        } else {
            cart[idx].quantity = newQty;
        }
        saveCart();
        renderCartUI();
    }
}

function renderCartUI() {
    const container = document.getElementById("cartItemsList");
    const totalContainer = document.getElementById("cartTotal");
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-cart">🛍️ Your cart is empty. Add some premium spare parts!</div>`;
        totalContainer.innerHTML = `<strong>Total: $0.00</strong>`;
        return;
    }
    
    let total = 0;
    let itemsHtml = "";
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemsHtml += `
            <div class="cart-item">
                <span class="cart-item-name">🔧 ${item.name}</span>
                <div>$${item.price.toFixed(2)} x ${item.quantity} = <strong>$${itemTotal.toFixed(2)}</strong></div>
                <div class="cart-item-controls">
                    <button class="cart-decr" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button class="cart-incr" data-id="${item.id}">+</button>
                    <button class="cart-remove" data-id="${item.id}">🗑️</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = itemsHtml;
    totalContainer.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;

    document.querySelectorAll('.cart-decr').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            updateCartItemQuantity(id, -1);
        });
    });
    
    document.querySelectorAll('.cart-incr').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            updateCartItemQuantity(id, 1);
        });
    });
    
    document.querySelectorAll('.cart-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            updateCartItemQuantity(id, -999);
        });
    });
}

// ========== RENDER FUNCTIONS ==========

function renderCars() {
    const grid = document.getElementById("carsGrid");
    if (!grid) return;
    
    grid.innerHTML = carsData.map(car => `
        <div class="car-card">
            <div class="car-img" style="background-image: url('${car.img}'); background-size: cover; background-position: center;"></div>
            <div class="car-info">
                <h3>${car.name}</h3>
                <div class="price">${car.price}</div>
                <div class="desc">${car.desc}</div>
                <button class="btn-small inquireBtn" data-car="${car.name}">Inquire Now</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.inquireBtn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const carName = btn.getAttribute('data-car');
            showTempToast(`📞 Request info for ${carName}. We'll contact you soon!`);
            setTimeout(() => {
                window.location.href = "contact.html";
            }, 800);
        });
    });
}

function renderParts() {
    const partsGrid = document.getElementById("partsGrid");
    if (!partsGrid) return;
    
    partsGrid.innerHTML = partsData.map(part => {
        const savings = (part.originalPrice - part.price).toFixed(2);
        return `
            <div class="part-card">
                <div class="discount-badge">-${part.discount}%</div>
                <div class="part-image">
                    <img src="${part.img}" alt="${part.name}" onerror="this.src='https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop'">
                </div>
                <div class="part-icon">${part.icon}</div>
                <h4>${part.name}</h4>
                <div class="part-category">${part.category}</div>
                <div class="part-price">
                    <span class="current-price">$${part.price.toFixed(2)}</span>
                    <span class="original-price">$${part.originalPrice.toFixed(2)}</span>
                </div>
                <div class="savings">💸 You save $${savings}</div>
                <span class="stock">✅ In Stock</span>
                <button class="part-add-btn" data-id="${part.id}" data-name="${part.name}" data-price="${part.price}">Add to Cart</button>
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.part-add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.dataset.id);
            const name = btn.dataset.name;
            const price = parseFloat(btn.dataset.price);
            addToCart({ id, name, price, stock: true });
        });
    });
}

function renderTeamGrid() {
    const gridContainer = document.getElementById('teamGrid');
    if (!gridContainer) return;

    let cardsHtml = '';
    teamMembers.forEach(member => {
        cardsHtml += `
            <div class="member-card">
                <div class="member-avatar">${member.avatar}</div>
                <h3>${member.name}</h3>
                <div class="member-role">${member.role}</div>
                <div class="member-desc">${member.desc}</div>
                <div class="social-icons">
                    <a href="${member.social.linkedin}" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                    <a href="${member.social.twitter}" target="_blank"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fas fa-envelope"></i></a>
                </div>
            </div>
        `;
    });
    gridContainer.innerHTML = cardsHtml;
}

function bindOwnerButton() {
    const btn = document.getElementById('ownerPortfolioBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            window.open('https://tanveer-portfolio-drab.vercel.app/', '_blank');
        });
    }
}

// ========== SETUP FUNCTIONS ==========

function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showTempToast("🛒 Cart is empty. Please add parts first!");
            } else {
                showTempToast("🎉 Order placed! (Demo) Our team will contact you.");
                cart = [];
                saveCart();
                renderCartUI();
                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1000);
            }
        });
    }
}

function setupContactForm() {
    const sendMsgBtn = document.getElementById('sendMsgBtn');
    if (sendMsgBtn) {
        sendMsgBtn.addEventListener('click', () => {
            const name = document.getElementById('contactName')?.value.trim();
            const email = document.getElementById('contactEmail')?.value.trim();
            
            if (name && email) {
                showTempToast(`Thanks ${name}! We'll reply within 24h.`);
                if (document.getElementById('contactName')) document.getElementById('contactName').value = '';
                if (document.getElementById('contactEmail')) document.getElementById('contactEmail').value = '';
                if (document.getElementById('contactMessage')) document.getElementById('contactMessage').value = '';
            } else {
                showTempToast("Please enter your name and email before sending.");
            }
        });
    }
}

function setupFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
        });
    });
}

function setupCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    }
    
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    animateCounter(stat, target);
                });
                observer.disconnect();
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) observer.observe(statsSection);
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========== INITIALIZATION ==========

function init() {
    loadCart();
    setActiveNavLink();
    setupFAQ();
    setupCounters();
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'cars.html') {
        renderCars();
    } else if (currentPage === 'parts.html') {
        renderParts();
    } else if (currentPage === 'cart.html') {
        renderCartUI();
        setupCheckout();
    } else if (currentPage === 'contact.html') {
        setupContactForm();
    } else if (currentPage === 'team.html') {
        renderTeamGrid();
        bindOwnerButton();
    }
}

document.addEventListener('DOMContentLoaded', init);