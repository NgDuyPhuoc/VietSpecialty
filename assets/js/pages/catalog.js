import { products, categories } from "../../../data/products.js";
import { params } from "../common.js";
import { matchesSearch } from "../common.js";
import { money } from "../catalog.js";
import { renderProducts } from "../catalog.js";

const main = document.querySelector('#page-content');

main.append(document.querySelector('#page-template').content.cloneNode(true));
document.body.classList.add('catalog-page');

const q = params.get('q') || '';
const selectedCategories = params.getAll('category');
const selectedProvinces = params.getAll('province');
const selectedStores = params.getAll('store');
const minPrice = params.has('minPrice') ? Number(params.get('minPrice')) : 0;
const maxPrice = params.has('maxPrice') ? Number(params.get('maxPrice')) : Infinity;
const optionTemplate = document.querySelector('#filter-option-template');
const filterForm = document.querySelector('#filter-form');
const categoryRoot = document.querySelector('#category-filters');
const provinceRoot = document.querySelector('#province-filters');
const storeRoot = document.querySelector('#store-filters');

const categoryShortcuts = document.querySelector('#catalog-categories');
categories.forEach(category => {
    const link = document.createElement('a');
    link.className = 'catalog-category-chip';
    link.href = 'products.html?category=' + encodeURIComponent(category.name);
    link.textContent = category.name;
    if (selectedCategories.includes(category.name)) link.classList.add('is-active');
    categoryShortcuts.append(link);
});

const filterToggle = document.querySelector('#filter-toggle');
filterToggle.addEventListener('click', () => {
    const isOpen = filterForm.classList.toggle('is-open');
    filterToggle.setAttribute('aria-expanded', String(isOpen));
});

const addFilterOption = (root, name, value, count, selected) => {
    const fragment = optionTemplate.content.cloneNode(true);
    const label = fragment.querySelector('label');
    const input = label.querySelector('input');
    input.name = name;
    input.value = value;
    input.checked = selected;
    label.querySelector('span').textContent = value;
    label.querySelector('small').textContent = count;
    root.append(fragment);
};

categories.forEach(category => addFilterOption(
    categoryRoot,
    'category',
    category.name,
    products.filter(product => product.category === category.name).length,
    selectedCategories.includes(category.name)
));

[...new Set(products.map(product => product.province))]
    .sort((a, b) => a.localeCompare(b, 'vi'))
    .forEach(province => addFilterOption(
        provinceRoot,
        'province',
        province,
        products.filter(product => product.province === province).length,
        selectedProvinces.includes(province)
    ));

[...new Set(products.map(product => product.store))]
    .sort((a, b) => a.localeCompare(b, 'vi'))
    .forEach(store => addFilterOption(
        storeRoot,
        'store',
        store,
        products.filter(product => product.store === store).length,
        selectedStores.includes(store)
    ));

document.querySelector('#min-price').value = params.get('minPrice') || '';
document.querySelector('#max-price').value = params.get('maxPrice') || '';

const collectFilters = () => {
    const minField = document.querySelector('#min-price');
    const maxField = document.querySelector('#max-price');
    const minValue = minField.value === '' ? 0 : Number(minField.value);
    const maxValue = maxField.value === '' ? Infinity : Number(maxField.value);
    maxField.setCustomValidity(maxValue < minValue
        ? 'Giá tối đa phải lớn hơn hoặc bằng giá tối thiểu.'
        : '');
    if (!filterForm.reportValidity()) return;

    const next = new URLSearchParams();
    const searchTerm = document.querySelector('#search-form input').value.trim();
    if (searchTerm) next.set('q', searchTerm);
    filterForm.querySelectorAll('input[name="category"]:checked')
        .forEach(input => next.append('category', input.value));
    filterForm.querySelectorAll('input[name="province"]:checked')
        .forEach(input => next.append('province', input.value));
    filterForm.querySelectorAll('input[name="store"]:checked')
        .forEach(input => next.append('store', input.value));
    const min = document.querySelector('#min-price').value;
    const max = document.querySelector('#max-price').value;
    if (min) next.set('minPrice', min);
    if (max) next.set('maxPrice', max);
    const sort = document.querySelector('#sort-select').value;
    if (sort) next.set('sort', sort);
    const query = next.toString();
    location.assign(location.pathname + (query ? '?' + query : '')); 
};

filterForm.addEventListener('submit', event => {
    event.preventDefault();
    collectFilters();
});

document.querySelector('#sort-select').value = params.get('sort') || '';
document.querySelector('#sort-select').addEventListener('change', collectFilters);

let items = products.filter(product => {
    const matchesQuery = !q || matchesSearch(q, product.name);
    return matchesQuery
        && (!selectedCategories.length || selectedCategories.includes(product.category))
        && (!selectedProvinces.length || selectedProvinces.includes(product.province))
        && (!selectedStores.length || selectedStores.includes(product.store))
        && product.price >= minPrice
        && product.price <= maxPrice;
});

const sort = params.get('sort');
if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
if (sort === 'popular') items.sort((a, b) => b.sold - a.sold);
if (sort === 'rating') items.sort((a, b) => b.rating - a.rating || b.sold - a.sold);
if (sort === 'newest') items.sort((a, b) => b.id - a.id);

document.querySelector('#listing-title').textContent = q
    ? 'Kết quả tìm kiếm: “' + q + '”'
    : selectedStores.length === 1
        ? selectedStores[0]
        : selectedCategories.length === 1
            ? selectedCategories[0]
            : selectedProvinces.length === 1
                ? selectedProvinces[0]
                : 'Tất cả đặc sản';
document.querySelector('#listing-description').textContent = q
    ? 'Có ' + items.length + ' sản phẩm phù hợp với từ khóa “' + q + '”. Bạn có thể điều chỉnh bộ lọc để tìm đúng món mình cần.'
    : selectedStores.length === 1
        ? 'Các sản phẩm hiện có từ cửa hàng ' + selectedStores[0] + '.'
        : selectedCategories.length || selectedProvinces.length || selectedStores.length || params.has('minPrice') || params.has('maxPrice')
            ? 'Thu hẹp lựa chọn theo danh mục, tỉnh thành hoặc khoảng giá để tìm món phù hợp.'
            : 'Khám phá hương vị địa phương, chọn món bạn yêu thích và tìm đặc sản từ khắp mọi miền.';
document.querySelector('#result-count').textContent = items.length + ' sản phẩm';
renderProducts(items);

const emptyResults = document.querySelector('#empty-results');
emptyResults.hidden = items.length > 0;
document.querySelector('#products').hidden = items.length === 0;

const activeFilters = document.querySelector('#active-filters');
const addFilterChip = (label, key, value) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'filter-chip';
    chip.textContent = label + ' ×';
    chip.addEventListener('click', () => {
        const next = new URLSearchParams(location.search);
        if (key === 'category' || key === 'province' || key === 'store') {
            const remaining = next.getAll(key).filter(item => item !== value);
            next.delete(key);
            remaining.forEach(item => next.append(key, item));
        } else next.delete(key);
        const query = next.toString();
        location.assign(location.pathname + (query ? '?' + query : '')); 
    });
    activeFilters.append(chip);
};
if (q) addFilterChip('Từ khóa: ' + q, 'q');
selectedCategories.forEach(value => addFilterChip(value, 'category', value));
selectedProvinces.forEach(value => addFilterChip(value, 'province', value));
selectedStores.forEach(value => addFilterChip(value, 'store', value));
if (params.has('minPrice')) addFilterChip('Từ ' + money(minPrice), 'minPrice');
if (params.has('maxPrice')) addFilterChip('Đến ' + money(maxPrice), 'maxPrice');
document.querySelector('.clear-filters').hidden = !location.search;
