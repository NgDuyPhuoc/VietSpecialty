import { products } from "../../../data/products.js";
import { normalizeText } from "../common.js";

const main = document.querySelector('#page-content');

main.append(
    document.querySelector('#page-template').content.cloneNode(true)
);
document.body.classList.add('stores-page');

const featuredStores = [
    { name: 'Tinh Hoa Bắc Bộ', region: 'Miền Bắc' },
    { name: 'Đặc Sản Miền Trung', region: 'Miền Trung' },
    { name: 'Đặc Sản Phương Nam', region: 'Miền Nam' }
];

featuredStores.forEach(({ name: storeName, region }) => {
    const a = document.createElement('article');
    a.className = 'store-card';
    const storeProducts = products.filter(product => product.store === storeName);
    const provincesForStore = [...new Set(storeProducts.map(product => product.province))];
    const categoriesForStore = [...new Set(storeProducts.map(product => product.category))];
    a.dataset.search = normalizeText(storeName);
    a.innerHTML = `
            <div class="store-card-head"><div class="store-avatar"></div><span class="store-local-badge">Đặc sản địa phương</span></div>
            <h3></h3>
            <p class="store-location"></p>
            <div class="store-card-meta"><b class="store-product-count"></b><small class="store-categories"></small></div>
            <a class="btn store-visit-link"></a>
        `;
    const avatar = a.querySelector('.store-avatar');
    const storeImage = document.createElement('img');
    storeImage.src = storeProducts[0].image;
    storeImage.alt = 'Sản phẩm tiêu biểu của ' + storeName;
    storeImage.loading = 'lazy';
    storeImage.decoding = 'async';
    storeImage.addEventListener('error', () => {
        storeImage.remove();
        avatar.textContent = storeName.slice(0, 2).toLocaleUpperCase('vi');
        avatar.classList.add('store-avatar-fallback');
    }, { once: true });
    avatar.append(storeImage);
    a.querySelector('h3').textContent = storeName;
    a.querySelector('.store-local-badge').textContent = region;
    a.querySelector('.store-location').textContent = provincesForStore.join(' · ');
    a.querySelector('.store-product-count').textContent = storeProducts.length + ' sản phẩm';
    a.querySelector('.store-categories').textContent = categoriesForStore.join(' · ');
    const storeLink = a.querySelector('.store-visit-link');
    storeLink.href = 'products.html?store=' + encodeURIComponent(storeName);
    storeLink.textContent = 'Xem sản phẩm →';
    document.querySelector('#store-list').append(a);
});
const storeSearch = document.querySelector('#store-search');
const storeResultCount = document.querySelector('#store-result-count');
const storeEmpty = document.querySelector('#store-empty');
const storeCards = [...document.querySelectorAll('.store-card')];
const filterStores = () => {
    const query = normalizeText(storeSearch.value);
    let visible = 0;
    storeCards.forEach(card => {
        const matches = card.dataset.search.includes(query);
        card.hidden = !matches;
        if (matches) visible++;
    });
    storeResultCount.textContent = visible + ' / ' + storeCards.length + ' cửa hàng';
    storeEmpty.hidden = visible > 0;
};
storeSearch.addEventListener('input', filterStores);
filterStores();
