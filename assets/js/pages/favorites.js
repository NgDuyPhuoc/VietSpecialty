import { products } from "../../../data/products.js";
import { renderProducts } from "../catalog.js";
import { getFavorites } from "../cart.js";

const main = document.querySelector('#page-content');

main.append(document.querySelector('#page-template').content.cloneNode(true));
document.querySelector('#listing-title').textContent = 'Sản phẩm yêu thích';
const favorites = getFavorites();
const items = products.filter(product => favorites.includes(product.id));
document.querySelector('#result-count').textContent = items.length + ' sản phẩm';
document.body.classList.add('favorites-page');
document.querySelector('.listing-layout').classList.add('favorites-layout');
document.querySelector('.filter-panel').hidden = true;
document.querySelector('#sort-select').hidden = true;
document.querySelector('#empty-results h2').textContent = 'Chưa có sản phẩm yêu thích';
document.querySelector('#empty-results p').textContent = 'Lưu những món bạn thích để dễ dàng tìm lại tại đây.';
const emptyLink = document.querySelector('#empty-results a');
emptyLink.href = 'products.html';
emptyLink.textContent = 'Khám phá đặc sản';
renderProducts(items);
document.querySelector('#empty-results').hidden = items.length > 0;
document.querySelector('#products').hidden = items.length === 0;
