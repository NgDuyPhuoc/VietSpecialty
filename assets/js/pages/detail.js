import { products } from "../../../data/products.js";
import { params } from "../common.js";
import { money } from "../catalog.js";
import { renderProducts } from "../catalog.js";
import { addCart } from "../cart.js";
import { getFavorites } from "../cart.js";

const main = document.querySelector('#page-content');

const p = products.find(
    x => x.id === Number(params.get('id'))
) || products[0];

main.append(
    document.querySelector('#page-template').content.cloneNode(true)
);
document.body.classList.add('detail-page');

const set = (id, value) => {
    document.querySelector(id).textContent = value;
};

const img = document.querySelector('#detail-img');

img.src = p.image;
img.alt = p.name;
img.onerror = () => { img.onerror = null; img.src = 'assets/images/product-fallback.svg'; };

document.title = p.name + ' | VietSpecialty';
set('#detail-location', '⌖ ' + p.province + '  ·  ' + p.category);
set('#detail-name', p.name);
set('#detail-tag', p.tag || 'Đặc sản địa phương');
set('#detail-rating', Number(p.rating || 0).toFixed(1));
set('#detail-sold', (p.sold || 0).toLocaleString('vi-VN') + ' lượt bán');
set('#detail-price', money(p.price));
const oldPrice = document.querySelector('#detail-old-price');
const discount = document.querySelector('#detail-discount');
if (p.oldPrice > p.price) {
    oldPrice.textContent = money(p.oldPrice);
    discount.textContent = 'Giảm ' + Math.round((p.oldPrice - p.price) / p.oldPrice * 100) + '%';
    discount.hidden = false;
} else {
    oldPrice.hidden = true;
    discount.hidden = true;
}
set('#detail-full-description', p.fullDescription || p.description);
set('#detail-serving-suggestion', p.servingSuggestion || 'Thưởng thức theo khẩu vị và hướng dẫn trên bao bì sản phẩm.');
set('#detail-province', p.province);
const storeLink = document.querySelector('#detail-store');
storeLink.textContent = p.store;
storeLink.href = 'products.html?store=' + encodeURIComponent(p.store);
set('#detail-category', p.category);
const favoriteButton = document.querySelector('#detail-favorite');
const syncFavorite = () => {
    const saved = getFavorites().includes(p.id);
    favoriteButton.textContent = saved ? '♥ Đã yêu thích' : '♡ Yêu thích';
    favoriteButton.setAttribute('aria-pressed', String(saved));
};
favoriteButton.onclick = () => {
    const current = getFavorites();
    const saved = !current.includes(p.id);
    localStorage.setItem('vs-favorites', JSON.stringify(saved ? [...current, p.id] : current.filter(id => id !== p.id)));
    syncFavorite();
};
syncFavorite();

let qty = 1;

document.querySelector('#plus').onclick = () => {
    document.querySelector('#qty').textContent = ++qty;
};

document.querySelector('#minus').onclick = () => {
    if (qty > 1) {
        document.querySelector('#qty').textContent = --qty;
    }
};

document.querySelector('#add-detail').onclick = () => {
    addCart(p.id, qty);
};

renderProducts(products.filter(product => product.id !== p.id)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category) || b.sold - a.sold)
    .slice(0, 4));
