const cryptoContainer = document.getElementById('crypto-container');
const searchInput = document.getElementById('searchInput');
const loader = document.getElementById('loader');
let cryptoData = [];

// 1. API dan ma'lumotlarni olish
async function fetchCoins() {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false');
        const data = await response.json();
        cryptoData = data;
        displayCoins(data);
        loader.style.display = 'none';
    } catch (error) {
        console.error("Xatolik yuz berdi:", error);
        cryptoContainer.innerHTML = "<tr><td colspan='5'>Ma'lumotlarni yuklashda xatolik...</td></tr>";
    }
}

// 2. Ma'lumotlarni ekranga chiqarish
function displayCoins(coins) {
    cryptoContainer.innerHTML = '';

    coins.forEach((coin, index) => {
        const isUp = coin.price_change_percentage_24h > 0;
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <div class="coin-info">
                        <img src="${coin.image}" alt="${coin.name}">
                        <span>${coin.name} <b>(${coin.symbol.toUpperCase()})</b></span>
                    </div>
                </td>
                <td>$${coin.current_price.toLocaleString()}</td>
                <td class="${isUp ? 'price-up' : 'price-down'}">
                    ${isUp ? '▲' : '▼'} ${Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                </td>
                <td>$${coin.market_cap.toLocaleString()}</td>
            </tr>
        `;
        cryptoContainer.insertAdjacentHTML('beforeend', row);
    });
}

// 3. Qidiruv funksiyasi
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredCoins = cryptoData.filter(coin =>
        coin.name.toLowerCase().includes(searchTerm) ||
        coin.symbol.toLowerCase().includes(searchTerm)
    );
    displayCoins(filteredCoins);
});

// Loyihani ishga tushirish
fetchCoins();
// Har 60 soniyada ma'lumotlarni yangilab turish
setInterval(fetchCoins, 60000);