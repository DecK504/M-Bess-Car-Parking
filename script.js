// BASE DE DATOS DE PRODUCTOS
const productsData = {
    monedas: [
        { name: "2,000 Monedas", img: "images/monedas.png", msg: "Hola, vengo de la web y quiero 2000 monedas." },
        { name: "5,000 Monedas", img: "images/monedas.png", msg: "Hola, vengo de la web y quiero 5000 monedas." },
        { name: "10,000 Monedas", img: "images/monedas.png", msg: "Hola, vengo de la web y quiero 10000 monedas." },
        { name: "15,000 Monedas", img: "images/monedas.png", msg: "Hola, vengo de la web y quiero 15000 monedas." }
    ],
    dinero: [
        { name: "10 Millones", img: "images/dineros.png", msg: "Hola, vengo de la web y quiero 10 millones." },
        { name: "20 Millones", img: "images/dineros.png", msg: "Hola, vengo de la web y quiero 20 millones." },
        { name: "40 Millones", img: "images/dineros.png", msg: "Hola, vengo de la web y quiero 40 millones." }
    ],
    carros: [
        { name: "Ford 650", img: "images/ford650.png", msg: "Hola, vengo de la web y quiero el Bugatti Chiron." },
        { name: "Celica", img: "images/celica.png", msg: "Hola, vengo de la web y quiero el Lamborghini Aventador." },
        { name: "Toyota Runer", img: "images/todo.png", msg: "Hola, vengo de la web y quiero el McLaren P1." },
        { name: "Elige El que quieras de la tienda (No de Paga)", img: "images/carros.png", msg: "Hola, vengo de la web y quiero un carro de la tienda." }
    ],
    cuentas: [
        { 
            name: "CUENTA KING", 
            img: "images/vip.png", 
            msg: "Hola, vengo de la web y quiero la Cuenta King con 50 millones, 20 mil monedas, carros exclusivos y rango King.",
            specs: ["50 Millones de dinero", "20,000 monedas", "Carros exclusivos", "Rango King"]
        },
        { 
            name: "CUENTA VIP", 
            img: "images/vip.png", 
            msg: "Hola, vengo de la web y quiero la Cuenta VIP con 20 millones, 10,000 monedas y carros exclusivos.",
            specs: ["20 Millones de dinero", "10,000 monedas", "Carros exclusivos"]
        },
        { 
            name: "CUENTA FULL GARAGE", 
            img: "images/vip.png", 
            msg: "Hola, vengo de la web y quiero la Cuenta Full Garage con garaje completo, vehículos exclusivos y nivel alto.",
            specs: ["Garaje completo", "Vehículos exclusivos", "Nivel alto"]
        }
    ]
};

const PHONE_NUMBER = "50431459422";
let currentCategory = "";
let countdownInterval;
let timeLeft = 80; // Tiempo global variable (80 segundos iniciales)

// MANEJO DE VISTAS ACTIVAS
function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(viewId).classList.add('active');
    
    if(viewId !== 'gate-page') {
        const video = document.getElementById('gate-video');
        video.pause();
        clearInterval(countdownInterval);
    }
}

// INICIAR PASARELA DE CONTADOR (PANTALLA PREVIA)
function openGate(category) {
    currentCategory = category;
    showView('gate-page');
    
    const video = document.getElementById('gate-video');
    video.currentTime = 0;
    video.play().catch(error => console.log("Reproducción asistida"));

    const continueBtn = document.getElementById('continue-btn');
    const lockIcon = document.getElementById('lock-icon');
    const timerBox = document.getElementById('timer-box');
    
    // Inyectar estructura limpia garantizando que exista el id="countdown"
    timerBox.innerHTML = '<p id="timer-text">Espera <span id="countdown">80</span> segundos para acceder</p>';
    
    continueBtn.disabled = true;
    lockIcon.className = "fas fa-lock";
    
    timeLeft = 80; // Inicializar en 1 min y 20 segundos
    document.getElementById('countdown').textContent = timeLeft;

    // Bucle del reloj que se ejecuta segundo a segundo sin detenerse
    clearInterval(countdownInterval);
    countdownInterval = setInterval(() => {
        timeLeft--;
        
        const countdownEl = document.getElementById('countdown');
        if (countdownEl) {
            countdownEl.textContent = timeLeft;
        }
        
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            continueBtn.disabled = false;
            lockIcon.className = "fas fa-lock-open";
            timerBox.innerHTML = '<p style="color: #00d2ff; font-weight: bold; text-shadow: 0 0 10px #00d2ff;">¡CATEGORÍA DESBLOQUEADA, ENTRA YA!</p>';
        }
    }, 1000);
}

// BOTÓN TRUCO: SI VISITAN TIKTOK REDUCE EL TIEMPO A SOLO 3 SEGUNDOS
function triggerFastPass() {
    // Si aún falta mucho tiempo, se baja inmediatamente a 3 segundos
    if (timeLeft > 3) {
        timeLeft = 3;
        const countdownEl = document.getElementById('countdown');
        if (countdownEl) {
            countdownEl.textContent = timeLeft;
        }
    }
}

// CARGAR LOS PRODUCTOS FILTRADOS (CON NOMBRE ARRIBA)
function loadCategoryProducts() {
    const grid = document.getElementById('products-grid');
    const title = document.getElementById('products-title');
    
    title.textContent = `CATEGORÍA: ${currentCategory.toUpperCase()}`;
    grid.innerHTML = ""; 

    const items = productsData[currentCategory];

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        let specsHTML = "";
        if(product.specs) {
            specsHTML = `<ul class="specs-list">`;
            product.specs.forEach(spec => { specsHTML += `<li>${spec}</li>`; });
            specsHTML += `</ul>`;
        }

        const encodedMsg = encodeURIComponent(product.msg);
        const wsUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedMsg}`;

        card.innerHTML = `
            <div class="product-header">
                <h3 class="product-name">${product.name}</h3>
            </div>
            <img src="${product.img}" alt="${product.name}" class="product-img" onerror="this.src='https://placehold.co/400x300/0d1726/00d2ff?text=${product.name}'">
            <div class="product-info">
                ${specsHTML}
                <a href="${wsUrl}" target="_blank" class="btn-order">Solicitar</a>
            </div>
        `;
        grid.appendChild(card);
    });

    showView('products-page');
}