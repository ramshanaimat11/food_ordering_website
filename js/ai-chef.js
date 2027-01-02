// AI Chef Assistant for Flavour Hub

const GEMINI_API_KEY = ""; // Optional: Add your free Gemini API key here if you want live cloud AI

const AI_FALLBACK_MENU = [
    { id: 1, name: "Double Smash Cheeseburger", category: "Burger", price: 850, rating: 4.9, tags: "burger beef cheese popular bestseller" },
    { id: 2, name: "Crispy Zinger Crunch Burger", category: "Burger", price: 720, rating: 4.8, tags: "burger chicken spicy zinger crunch" },
    { id: 3, name: "Wood-Fired Pepperoni Pizza", category: "Pizza", price: 1650, rating: 4.9, tags: "pizza pepperoni cheese hot" },
    { id: 4, name: "Margherita Classico Pizza", category: "Pizza", price: 1350, rating: 4.7, tags: "pizza veg vegetarian cheese classic" },
    { id: 5, name: "Salmon Sushi Platter (8 pcs)", category: "Asian", price: 1950, rating: 4.9, tags: "asian sushi salmon chef special" },
    { id: 6, name: "Spicy Ramen Noodles Bowl", category: "Asian", price: 1100, rating: 4.8, tags: "asian spicy ramen noodles bowl hot" },
    { id: 7, name: "Grilled Chicken Quinoa Bowl", category: "Healthy", price: 980, rating: 4.7, tags: "healthy protein chicken diet gym bowl" },
    { id: 8, name: "Chocolate Lava Cake & Sundae", category: "Desserts", price: 650, rating: 4.9, tags: "dessert sweet chocolate cake ice cream" },
    { id: 9, name: "Mint Margarita", category: "Drinks", price: 320, rating: 4.9, tags: "drink drinks drik cold beverage fresh mint lemon" },
    { id: 10, name: "Chilled Soft Drink (Coke / Sprite)", category: "Drinks", price: 180, rating: 4.7, tags: "drink drinks drik soda coke pepsi sprite cold beverage" },
    { id: 11, name: "Loaded Masala Fries", category: "Sides", price: 450, rating: 4.8, tags: "fries chips snacks spicy sides loaded" }
];

document.addEventListener("DOMContentLoaded", () => {
    injectAIChatWidget();
});

function injectAIChatWidget() {
    const widgetHTML = `
        <button class="ai-fab-btn" id="aiFabBtn" title="Ask Flavour Hub AI Chef">
            <i class="fas fa-robot"></i> Ask AI Chef
        </button>

        <div class="ai-chat-window" id="aiChatWindow">
            <div class="ai-chat-header">
                <div>
                    <h4><i class="fas fa-fire-flame-curved" style="color:#ff5722;"></i> Flavour Hub AI Chef</h4>
                    <span>● Online • Smart Food Assistant</span>
                </div>
                <button class="ai-close-btn" id="aiCloseBtn"><i class="fas fa-times"></i></button>
            </div>

            <div class="ai-chat-messages" id="aiChatMessages">
                <div class="ai-msg bot">
                    👋 Hi! I'm your <strong>Flavour Hub AI Chef</strong>.<br>
                    Tell me your mood, spice level, or budget and I'll recommend the best dishes for you!
                    <br><br>
                    <strong>Try a demo prompt:</strong>
                    <div class="ai-demo-chips">
                        <button class="ai-chip" onclick="sendDemoPrompt('Spicy food under 1000')">Spicy under Rs. 1000</button>
                        <button class="ai-chip" onclick="sendDemoPrompt('Best healthy meal for gym')">Healthy / Gym meal</button>
                        <button class="ai-chip" onclick="sendDemoPrompt('Suggest a cold drink')">Cold drinks</button>
                        <button class="ai-chip" onclick="sendDemoPrompt('Suggest a sweet dessert')">Sweet dessert</button>
                    </div>
                </div>
            </div>

            <form class="ai-chat-input-bar" id="aiChatForm">
                <input type="text" id="aiUserInput" placeholder="e.g. Spicy dinner under 1000, drinks..." autocomplete="off">
                <button type="submit" class="ai-send-btn"><i class="fas fa-paper-plane"></i></button>
            </form>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", widgetHTML);

    const fab = document.getElementById("aiFabBtn");
    const win = document.getElementById("aiChatWindow");
    const closeBtn = document.getElementById("aiCloseBtn");
    const form = document.getElementById("aiChatForm");

    fab.addEventListener("click", () => win.classList.toggle("open"));
    closeBtn.addEventListener("click", () => win.classList.remove("open"));

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = document.getElementById("aiUserInput");
        const query = input.value.trim();
        if (!query) return;
        input.value = "";
        await handleAIQuery(query);
    });
}

window.sendDemoPrompt = function (text) {
    handleAIQuery(text);
};

async function handleAIQuery(query) {
    const messagesBox = document.getElementById("aiChatMessages");

    // User bubble
    const userDiv = document.createElement("div");
    userDiv.className = "ai-msg user";
    userDiv.textContent = query;
    messagesBox.appendChild(userDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    // Bot typing bubble
    const botDiv = document.createElement("div");
    botDiv.className = "ai-msg bot";
    botDiv.innerHTML = `<i class="fas fa-spinner fa-spin"></i> AI Chef is thinking...`;
    messagesBox.appendChild(botDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    const menuList = (typeof menuItems !== "undefined" && Array.isArray(menuItems) && menuItems.length > 0)
        ? menuItems
        : AI_FALLBACK_MENU;

    // Try Gemini API if key is provided, otherwise use smart local AI matcher
    if (GEMINI_API_KEY) {
        try {
            const reply = await askGeminiAPI(query, menuList);
            botDiv.innerHTML = reply;
            messagesBox.scrollTop = messagesBox.scrollHeight;
            return;
        } catch (err) {
            console.warn("Gemini API fallback used:", err);
        }
    }

    setTimeout(() => {
        const result = generateSmartRecommendation(query, menuList);
        botDiv.innerHTML = result;
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }, 450);
}

function generateSmartRecommendation(query, menuList) {
    const q = query.toLowerCase().trim();

    // 1. Greetings / Casual chat
    if (/^(hi|hello|hey|salam|assalam|aoa|kia hal|kaise ho|kese ho)/.test(q)) {
        return `👋 Salam! Main <strong>Flavour Hub AI Chef</strong> hoon. Aapko burger, pizza, spicy food, drinks, ya kisi specific budget (e.g. <em>under 1000</em>) mein kya chahiye?`;
    }

    // 2. Detect budget number (e.g. "under 1000", "500 se kam", "sasta")
    const budgetMatch = q.match(/\b(\d{3,4})\b/);
    const maxBudget = budgetMatch ? parseInt(budgetMatch[1], 10) : null;

    // 3. Intent & Keyword Detection (English + Roman Urdu + common typos)
    const wantsDrink = /(drink|drik|drnk|beverage|soda|coke|pepsi|sprite|cola|juice|shake|mojito|margarita|water|tea|coffee|chai|lassi|cold|peena|pyas)/.test(q);
    const wantsBurger = /(burger|zinger|smash|patty|beef|bun)/.test(q);
    const wantsPizza = /(pizza|pepperoni|margherita|crust|slice|fajita|tikka)/.test(q);
    const wantsAsian = /(asian|sushi|ramen|noodles|salmon)/.test(q);
    const wantsSpicy = /(spicy|mirch|teekha|hot|masala|zinger)/.test(q);
    const wantsHealthy = /(healthy|gym|diet|protein|fitness|quinoa|salad)/.test(q);
    const wantsSweet = /(sweet|dessert|desserts|cake|meetha|chocolate|ice cream|sundae|brownie)/.test(q);
    const wantsFries = /(fries|chips|loaded|snack|sides|starter)/.test(q);
    const wantsVeg = /(veg|vegetarian|sabzi|no meat)/.test(q);
    const wantsPopular = /(best|popular|recommend|bestseller|top|special|suggest|kya khaon)/.test(q);

    const hasSpecificIntent =
        wantsDrink || wantsBurger || wantsPizza || wantsAsian ||
        wantsSpicy || wantsHealthy || wantsSweet || wantsFries ||
        wantsVeg || maxBudget !== null;

    // 4. Special handling for Drinks so it never returns Burgers/Pizza
    if (wantsDrink) {
        let drinks = menuList.filter(item => {
            const text = `${item.name} ${item.category} ${item.description || ""} ${item.tags || ""}`.toLowerCase();
            return /(drink|beverage|soda|coke|pepsi|sprite|juice|shake|mojito|margarita|water|tea|coffee)/.test(text);
        });

        if (maxBudget !== null) {
            drinks = drinks.filter(item => item.price <= maxBudget);
        }

        if (drinks.length > 0) {
            const intro = maxBudget
                ? `Here are the best drinks under <strong>Rs. ${maxBudget}</strong>:`
                : `Here are the refreshing drinks I recommend:`;
            return `${intro}${renderRecCards(drinks.slice(0, 3))}`;
        }

        return `Sorry! Is waqt humare menu mein matching <strong>drinks</strong> available nahi hain. Aap <em>burger, pizza, ramen, ya desserts</em> pooch sakti hain!`;
    }

    // 5. Score remaining menu items
    let scored = menuList.map(item => {
        let score = 0;
        const text = `${item.name} ${item.category} ${item.description || ""} ${item.tags || ""}`.toLowerCase();
        const cat = (item.category || "").toLowerCase();

        if (maxBudget !== null) {
            if (item.price <= maxBudget) score += 4;
            else score -= 6;
        }

        if (wantsSpicy && text.includes("spicy")) score += 6;
        if (wantsHealthy && (cat.includes("healthy") || text.includes("protein") || text.includes("gym"))) score += 6;
        if (wantsSweet && (cat.includes("dessert") || text.includes("sweet") || text.includes("cake"))) score += 6;
        if (wantsBurger && (cat.includes("burger") || text.includes("burger"))) score += 6;
        if (wantsPizza && (cat.includes("pizza") || text.includes("pizza"))) score += 6;
        if (wantsAsian && (cat.includes("asian") || text.includes("sushi") || text.includes("ramen") || text.includes("noodles"))) score += 6;
        if (wantsFries && (cat.includes("side") || text.includes("fries") || text.includes("chips"))) score += 6;
        if (wantsVeg && text.includes("veg")) score += 6;

        // Direct word matching (for any dish name typed by user)
        const words = q.split(/\s+/).filter(w => w.length > 2);
        words.forEach(w => {
            if (text.includes(w)) score += 3;
        });

        if (wantsPopular && item.rating >= 4.8) score += 3;

        return { item, score };
    });

    scored.sort((a, b) => b.score - a.score || b.item.rating - a.item.rating);

    const topMatches = scored.filter(s => s.score > 0).slice(0, 2);

    // If user asked for popular/best with no specific filter
    if (topMatches.length === 0 && wantsPopular) {
        const popular = scored.slice(0, 2).map(s => s.item);
        return `Here are our top-rated customer favorites:${renderRecCards(popular)}`;
    }

    // If nothing matched and user had a specific query, be honest instead of pushing burger/pizza
   if (topMatches.length === 0) {
        return `
            I couldn't find an exact match for that request. Try asking me things like:<br>
            <div class="ai-demo-chips" style="margin-top:8px;">
                <button class="ai-chip" onclick="sendDemoPrompt('Cheapest item')">Cheapest item</button>
                <button class="ai-chip" onclick="sendDemoPrompt('Cold drinks')">Cold drinks</button>
                <button class="ai-chip" onclick="sendDemoPrompt('Spicy food under 1000')">Spicy under 1000</button>
                <button class="ai-chip" onclick="sendDemoPrompt('Best burger or pizza')">Best burger/pizza</button>
            </div>
        `;
    }

    const finalItems = topMatches.map(s => s.item);
    let intro = maxBudget
        ? `Here are the best picks under <strong>Rs. ${maxBudget}</strong>:`
        : `Based on your craving, I recommend:`;

    return `${intro}${renderRecCards(finalItems)}`;
}

function renderRecCards(items) {
    return items.map(item => `
        <div class="ai-rec-card">
            <div class="ai-rec-info">
                <strong>${item.name}</strong>
                <small>Rs. ${item.price} • ⭐ ${item.rating}</small>
            </div>
            <button class="ai-rec-btn" onclick="window.aiQuickAdd(${item.id})">Add</button>
        </div>
    `).join("");
}

window.aiQuickAdd = function (id) {
    if (typeof openCustomizeModal === "function") {
        document.getElementById("aiChatWindow").classList.remove("open");
        openCustomizeModal(id);
    } else {
        window.location.href = "menu.html";
    }
};

async function askGeminiAPI(query, menuList) {
    const menuSummary = menuList.map(m => `${m.name} (${m.category}, Rs.${m.price}, Rating ${m.rating})`).join("; ");
    const prompt = `You are Flavour Hub's friendly AI Chef. Menu: ${menuSummary}. User asks: "${query}". Recommend 1-2 exact items from the menu with short reason in 2-3 lines. If the user asks for something not on the menu, politely tell them.`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/\n/g, "<br>") || "Try our Double Smash Cheeseburger!";
}