// 1. Большой каталог одежды и аксессуаров (12 товаров)
const products = [
    {
        id: 1,
        name: "Шерстяное пальто Oversize",
        category: "outerwear",
        tag: "ХИТ СЕЗОНА",
        material: "80% шерсть мериноса, 20% кашемир",
        price: 89000,
        img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
        desc: "Двубортное пальто свободного кроя с шелковой подкладкой. Выдерживает до -15°C."
    },
    {
        id: 2,
        name: "Кашемировый свитер High-Neck",
        category: "knitwear",
        tag: "ЛИМИТЕД",
        material: "100% монгольский кашемир",
        price: 54000,
        img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop",
        desc: "Невесомый теплый свитер с высоким воротником. Не скатывается и держит форму."
    },
    {
        id: 3,
        name: "Брюки палаццо со складками",
        category: "trousers",
        tag: "БАЗА",
        material: "Костюмная шерсть Super 120s",
        price: 42000,
        img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop",
        desc: "Брюки высокой посадки с защипами у пояса. Визуально вытягивают силуэт."
    },
    {
        id: 4,
        name: "Удлиненный тренч из габардина",
        category: "outerwear",
        tag: "ВОДОНЕПРОНИЦАЕМЫЙ",
        material: "100% органический хлопок",
        price: 76000,
        img: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop",
        desc: "Классический тренч с защитой от ветра и дождя со съемным поясом."
    },
    {
        id: 5,
        name: "Кожаная куртка-бомбер Noir",
        category: "outerwear",
        tag: "ПРЕМИУМ",
        material: "100% натуральная кожа наппа",
        price: 115000,
        img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop",
        desc: "Минималистичный бомбер из мягкой матовой кожи с металлической фурнитурой Riri."
    },
    {
        id: 6,
        name: "Худи Heavyweight 500gsm",
        category: "knitwear",
        tag: "СТРИТВИР",
        material: "100% плотный футер-трехнитка",
        price: 36000,
        img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
        desc: "Объемное худи с двойным капюшоном и спущенным плечом без лишних принтов."
    },
    {
        id: 7,
        name: "Джинсы Straight Raw Denim",
        category: "trousers",
        tag: "ЯПОНСКИЙ ДЕНИМ",
        material: "100% хлопок 14 oz (Okayama)",
        price: 48000,
        img: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop",
        desc: "Прямые джинсы из необработанного японского денима, который красиво стареет со временем."
    },
    {
        id: 8,
        name: "Пуховик Matte Down Jacket",
        category: "outerwear",
        tag: "ЗИМА -25°C",
        material: "Мембрана, 90% гусиный пух",
        price: 98000,
        img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop",
        desc: "Легкий и сверхтеплый пуховик с матовым покрытием и ветрозащитной планкой."
    },
    {
        id: 9,
        name: "Кардиган на пуговицах Merino",
        category: "knitwear",
        tag: "НОВИНКА",
        material: "100% экстратонкая шерсть мериноса",
        price: 45000,
        img: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?q=80&w=800&auto=format&fit=crop",
        desc: "Универсальный кардиган свободной посадки с пуговицами из натурального рога."
    },
    {
        id: 10,
        name: "Брюки карго Technical Wool",
        category: "trousers",
        tag: "URBAN",
        material: "70% шерсть, 30% нейлон",
        price: 46000,
        img: "https://images.unsplash.com/photo-1624378441864-6eda7eac51cb?q=80&w=800&auto=format&fit=crop",
        desc: "Современные карго со скрытыми объемными карманами и утяжками по низу штанин."
    },
    {
        id: 11,
        name: "Сумка-тоут из зернистой кожи",
        category: "accessories",
        tag: "АКСЕССУАР",
        material: "100% телячья кожа",
        price: 62000,
        img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
        desc: "Вместительная минималистичная сумка с отделением для ноутбука 16 дюймов."
    },
    {
        id: 12,
        name: "Шарф из шерсти беби-альпака",
        category: "accessories",
        tag: "ПОДАРОК",
        material: "100% перуанская альпака",
        price: 24000,
        img: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=800&auto=format&fit=crop",
        desc: "Широкий теплый шарф с бахромой. Невероятно мягкий и гипоаллергенный."
    }
];

// 2. Расширенный каталог кроссовок и обуви (6 моделей)
const sneakers = [
    {
        id: 101,
        name: "Кроссовки Minimal Leather White",
        category: "sneakers",
        tag: "ТОП ПРОДАЖ",
        material: "100% телячья кожа, подошва Vibram",
        price: 58000,
        img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop",
        desc: "Идеально белые кожаные кроссовки ручной работы с мягкой анатомической стелькой."
    },
    {
        id: 102,
        name: "Кроссовки Noir Runner Dark",
        category: "sneakers",
        tag: "НОВИНКА",
        material: "Замша, нубук, дышащая сетка",
        price: 64000,
        img: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop",
        desc: "Технологичная модель для города в глубоких графитовых тонах с амортизацией."
    },
    {
        id: 103,
        name: "Кеды Low-Top Minimalist",
        category: "sneakers",
        tag: "КЛАССИКА",
        material: "Натуральная матовая кожа",
        price: 49000,
        img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop",
        desc: "Лаконичные низкие кеды, которые одинаково хорошо смотрятся с костюмом и джинсами."
    },
    {
        id: 104,
        name: "Кроссовки Retro Suede Beige",
        category: "sneakers",
        tag: "ЛИМИТЕД",
        material: "Итальянская замша, каучук",
        price: 61000,
        img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop",
        desc: "Винтажный беговой силуэт в теплых песочных оттенках на ретро-подошве."
    },
    {
        id: 105,
        name: "Высокие кеды High-Top Noir",
        category: "sneakers",
        tag: "ОСЕНЬ-ЗИМА",
        material: "Зернистая кожа, утепленный подклад",
        price: 69000,
        img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop",
        desc: "Высокие кожаные кеды для прохладной погоды с усиленной защитой от влаги."
    },
    {
        id: 106,
        name: "Челси из замши Chelsea Boots",
        category: "sneakers",
        tag: "КЛАССИКА",
        material: "Водоотталкивающая замша, кожа",
        price: 78000,
        img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=800&auto=format&fit=crop",
        desc: "Классические ботинки челси на массивной легкой подошве для городских образов."
    }
];

// Вопросы AI-стилиста
const stylistQuestions = [
    {
        question: "Какой ритм жизни преобладает в вашем расписании?",
        options: [
            { text: "Деловые встречи и работа в городе", style: "classic" },
            { text: "Свободный график, путешествия и прогулки", style: "casual" },
            { text: "Вечерние мероприятия и культурные выходы", style: "evening" }
        ]
    },
    {
        question: "Какая обувь или стиль вам ближе?",
        options: [
            { text: "Ботинки челси и строгие шерстяные пальто", style: "classic" },
            { text: "Кожаные кроссовки, худи и расслабленный oversize", style: "casual" },
            { text: "Минималистичные кеды и кашемировый трикотаж", style: "evening" }
        ]
    }
];

// Отзывы
const reviews = [
    {
        text: "«Кроссовки Minimal White и пальто Oversize — это идеальное сочетание. Качество кожи потрясающее!»",
        author: "— Максим В., предприниматель"
    },
    {
        text: "«Заказала кашемировый свитер и японские джинсы. Доставка в Алматы заняла всего 3 часа, все идеально село.»",
        author: "— Диана С., дизайнер"
    },
    {
        text: "«Кожаный бомбер и высокие кеды стали любимыми вещами на осень. Никаких лишних логотипов, только стиль.»",
        author: "— Арман Т., архитектор"
    }
];

let cart = [];
let currentStep = 0;
let styleScores = { classic: 0, casual: 0, evening: 0 };
let currentReview = 0;

// Мобильное меню
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");
burgerBtn.addEventListener("click", () => navMenu.classList.toggle("active"));

// Рендер одежды
const productsGrid = document.getElementById("productsGrid");
function renderProducts(filter = "all") {
    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
    productsGrid.innerHTML = filtered.map(item => `
        <div class="product-card">
            <div class="product-visual" onclick="openProductModal(${item.id}, 'clothes')">
                <span class="product-tag">${item.tag}</span>
                <img src="${item.img}" alt="${item.name}" class="product-img">
            </div>
            <div class="product-info">
                <h3 class="product-title">${item.name}</h3>
                <p class="product-material">${item.material}</p>
                <div class="product-bottom">
                    <span class="product-price">${item.price.toLocaleString()} ₸</span>
                    <button class="add-btn" onclick="addToCart(${item.id}, 'M', 'clothes')">+ В корзину</button>
                </div>
            </div>
        </div>
    `).join("");
}
renderProducts();

// Фильтрация одежды
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderProducts(btn.dataset.filter);
    });
});

// Рендер кроссовок
const sneakersGrid = document.getElementById("sneakersGrid");
function renderSneakers() {
    sneakersGrid.innerHTML = sneakers.map(item => `
        <div class="product-card">
            <div class="product-visual" onclick="openProductModal(${item.id}, 'sneakers')">
                <span class="product-tag">${item.tag}</span>
                <img src="${item.img}" alt="${item.name}" class="product-img">
            </div>
            <div class="product-info">
                <h3 class="product-title">${item.name}</h3>
                <p class="product-material">${item.material}</p>
                <div class="product-bottom">
                    <span class="product-price">${item.price.toLocaleString()} ₸</span>
                    <button class="add-btn" onclick="addToCart(${item.id}, '42', 'sneakers')">+ В корзину</button>
                </div>
            </div>
        </div>
    `).join("");
}
renderSneakers();

// Модальное окно
const productModal = document.getElementById("productModal");
const productModalBody = document.getElementById("productModalBody");
let selectedSize = "M";

window.openProductModal = function(id, type) {
    const item = type === 'clothes' ? products.find(p => p.id === id) : sneakers.find(p => p.id === id);
    selectedSize = type === 'clothes' ? 'M' : '42';
    const sizes = type === 'clothes' ? ["S", "M", "L", "XL"] : ["40", "41", "42", "43", "44"];

    productModalBody.innerHTML = `
        <img src="${item.img}" alt="${item.name}" style="width: 100%; height: 220px; object-fit: cover; margin-bottom: 16px; border: 1px solid var(--border-color);">
        <span class="badge">${item.tag}</span>
        <h3 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 8px;">${item.name}</h3>
        <p style="color: var(--accent-gold); font-size: 1.2rem; margin-bottom: 12px;">${item.price.toLocaleString()} ₸</p>
        <p style="color: var(--text-muted); margin-bottom: 12px;">${item.desc}</p>
        <p style="font-size: 0.85rem; margin-bottom: 12px;"><strong>Материалы:</strong> ${item.material}</p>
        <div class="size-selector">
            ${sizes.map(size => `
                <button class="size-btn ${size === selectedSize ? 'active' : ''}" onclick="selectSize(this, '${size}')">${size}</button>
            `).join("")}
        </div>
        <button class="btn btn-primary full-width" onclick="addToCart(${item.id}, selectedSize, '${type}'); closeModal();">Добавить в корзину</button>
    `;
    productModal.classList.add("open");
};

window.selectSize = function(btn, size) {
    document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSize = size;
};

function closeModal() {
    productModal.classList.remove("open");
}
document.getElementById("closeProductModal").addEventListener("click", closeModal);

// Корзина
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

document.getElementById("openCartBtn").addEventListener("click", () => cartDrawer.classList.add("open"));
document.getElementById("closeCartBtn").addEventListener("click", () => cartDrawer.classList.remove("open"));

window.addToCart = function(id, size, type) {
    const item = type === 'clothes' ? products.find(p => p.id === id) : sneakers.find(p => p.id === id);
    cart.push({ ...item, size, cartId: Date.now() + Math.random() });
    updateCartUI();
    cartDrawer.classList.add("open");
};

window.removeFromCart = function(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    updateCartUI();
};

function updateCartUI() {
    cartCountEl.textContent = cart.length;
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<p style="color: var(--text-muted);">Корзина пока пуста.</p>`;
        cartTotalEl.textContent = "0 ₸";
        return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <img src="${item.img}" alt="${item.name}" style="width: 48px; height: 48px; object-fit: cover;">
                    <div>
                        <div style="font-size: 0.9rem;">${item.name} (${item.size})</div>
                        <div style="color: var(--accent-gold); font-size: 0.85rem;">${item.price.toLocaleString()} ₸</div>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.cartId})">✕</button>
            </div>
        `;
    }).join("");

    cartTotalEl.textContent = `${total.toLocaleString()} ₸`;
}
updateCartUI();

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return alert("Корзина пуста.");
    alert("Спасибо за заказ! Менеджер NOIR ATELIER свяжется с вами для подтверждения доставки.");
    cart = [];
    updateCartUI();
    cartDrawer.classList.remove("open");
});

// Тема
document.getElementById("themeToggleBtn").addEventListener("click", () => {
    document.body.classList.toggle("warm-light");
});

// Стилист
const stylistBody = document.getElementById("stylistBody");
const stepCounter = document.getElementById("stepCounter");

function renderStylistStep() {
    if (currentStep >= stylistQuestions.length) {
        const bestStyle = Object.keys(styleScores).reduce((a, b) => styleScores[a] > styleScores[b] ? a : b);
        const recommendations = {
            classic: "Шерстяное пальто Oversize + Брюки палаццо + Ботинки Chelsea Boots.",
            casual: "Кожаный бомбер Noir + Худи Heavyweight + Кроссовки Minimal Leather White.",
            evening: "Кашемировый свитер High-Neck + Японские джинсы + Кеды Low-Top Minimalist."
        };
        stepCounter.textContent = "Готово";
        stylistBody.innerHTML = `
            <h3 style="font-family: var(--font-serif); font-size: 1.6rem; color: var(--accent-gold); margin-bottom: 12px;">Ваша идеальная капсула:</h3>
            <p style="margin-bottom: 24px;">${recommendations[bestStyle]}</p>
            <button class="btn btn-outline" onclick="resetStylist()">Пройти заново</button>
        `;
        return;
    }
    const q = stylistQuestions[currentStep];
    stepCounter.textContent = `Шаг ${currentStep + 1} из ${stylistQuestions.length}`;
    stylistBody.innerHTML = `
        <h3 style="font-size: 1.2rem; margin-bottom: 12px;">${q.question}</h3>
        <div class="quiz-options">
            ${q.options.map(opt => `<button class="quiz-option" onclick="answerStylist('${opt.style}')">${opt.text}</button>`).join("")}
        </div>
    `;
}

window.answerStylist = function(style) {
    styleScores[style]++;
    currentStep++;
    renderStylistStep();
};

window.resetStylist = function() {
    currentStep = 0;
    styleScores = { classic: 0, casual: 0, evening: 0 };
    renderStylistStep();
};
renderStylistStep();

// Отзывы
const reviewText = document.getElementById("reviewText");
const reviewAuthor = document.getElementById("reviewAuthor");

function renderReview() {
    reviewText.textContent = reviews[currentReview].text;
    reviewAuthor.textContent = reviews[currentReview].author;
}
renderReview();

document.getElementById("nextReview").addEventListener("click", () => {
    currentReview = (currentReview + 1) % reviews.length;
    renderReview();
});

document.getElementById("prevReview").addEventListener("click", () => {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    renderReview();
});