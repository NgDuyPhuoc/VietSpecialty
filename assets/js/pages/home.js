import { products, categories, provinces } from "../../../data/products.js";
import { renderProducts } from "../catalog.js";

const main = document.querySelector('#page-content');

const categoriesEl = document.querySelector('#categories');
const categoryTemplate = document.querySelector(
    '#category-card-template'
);

categories.forEach(c => {
    const fragment = categoryTemplate.content.cloneNode(true);
    const a = fragment.querySelector('.category-card');

    a.href = 'products.html?category=' + encodeURIComponent(c.name);

    const sample = products.find(p => p.category === c.name);
    const image = a.querySelector('img');

    image.src = sample?.image || products[0].image;
    image.alt = c.name;

    a.querySelector('.category-emoji').textContent = c.emoji;
    a.querySelector('b').textContent = c.name;
    a.querySelector('small').textContent =
        products.filter(product => product.category === c.name).length + ' sản phẩm · Khám phá →';

    categoriesEl.append(fragment);
});

renderProducts([...products].sort((a, b) => b.sold - a.sold).slice(0, 4));

renderProducts(
    [...products].sort((a, b) => b.id - a.id).slice(0, 4),
    document.querySelector('#new-products')
);

provinces.forEach(p => {
    const a = document.createElement('a');

    a.className = 'province-card';
    a.style.backgroundImage = 'url(' + p.image + ')';

    a.innerHTML = `
            <div>
                <small>HƯƠNG VỊ ĐỊA PHƯƠNG</small>
                <h3></h3>
                <span></span>
            </div>
        `;

    a.querySelector('h3').textContent = p.name;
    a.querySelector('span').textContent = p.place + ' →';
    a.href = 'provinces.html';

    document.querySelector('#home-provinces').append(a);
});
