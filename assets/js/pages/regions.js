import { products, provinces } from "../../../data/products.js";
import { normalizeText } from "../common.js";

const main = document.querySelector('#page-content');

main.append(
    document.querySelector('#page-template').content.cloneNode(true)
);
document.body.classList.add('provinces-page');

provinces.forEach(p => {
    const a = document.createElement('a');

    a.className = 'province-card region-card';
    a.style.backgroundImage = 'url(' + p.image + ')';

    a.innerHTML = `
            <div>
                <small>KHÁM PHÁ ĐẶC SẢN</small>
                <h3></h3>
                <span></span>
            </div>
        `;

    a.querySelector('h3').textContent = p.name;
    const regionPlaces = p.place.split('·').map(place => place.trim());
    const regionProducts = products.filter(product => regionPlaces.some(place =>
        normalizeText(product.province).includes(normalizeText(place)) || normalizeText(place).includes(normalizeText(product.province))
    ));
    a.querySelector('span').textContent = regionProducts.length + ' sản phẩm · ' + p.place + ' →';
    const regionQuery = new URLSearchParams();
    [...new Set(regionProducts.map(product => product.province))].forEach(province => regionQuery.append('province', province));
    const queryString = regionQuery.toString();
    a.href = 'products.html' + (queryString ? '?' + queryString : '');

    document.querySelector('#province-cards').append(a);
});

const provinceNames = [...new Set(products.map(product => product.province))].sort((a, b) => a.localeCompare(b, 'vi'));
provinceNames.forEach(p => {
    const a = document.createElement('a');

    a.className = 'category-card province-list-card';
    a.href =
        'products.html?province=' + encodeURIComponent(p);

    a.innerHTML = `
            <div class="category-emoji" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                    <path d="m3.75 5.5 5.5-1.75 5.5 1.75 5.5-1.75v14.5l-5.5 1.75-5.5-1.75-5.5 1.75z" />
                    <path d="M9.25 3.75v14.5m5.5-12.75v14.5" />
                    <circle cx="12" cy="10.5" r="1.45" />
                </svg>
            </div>
            <b></b>
            <small></small>
        `;

    a.querySelector('b').textContent = p;

    a.querySelector('small').textContent =
        products.filter(x => x.province === p).length +
        ' sản phẩm';

    document.querySelector('#province-list').append(a);
});
const provinceSearch = document.querySelector('#province-search');
const provinceCount = document.querySelector('#province-result-count');
const provinceEmpty = document.querySelector('#province-empty');
const filterProvinceList = () => {
    const query = normalizeText(provinceSearch.value);
    let visible = 0;
    document.querySelectorAll('.province-list-card').forEach(card => {
        const matches = normalizeText(card.querySelector('b').textContent).includes(query);
        card.hidden = !matches;
        if (matches) visible++;
    });
    provinceCount.textContent = visible + ' tỉnh thành có đặc sản trong gian hàng.';
    provinceEmpty.hidden = visible > 0;
};
provinceSearch.addEventListener('input', filterProvinceList);
filterProvinceList();
