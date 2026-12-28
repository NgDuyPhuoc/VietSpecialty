import { products } from "../../data/products.js";
import { money } from "./catalog.js";
import { updateCartCount } from "./cart.js";
import { getCurrentUser, logout } from "./auth.js";
export const params = new URLSearchParams(location.search);
export const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(link => {
    const targetPage = new URL(link.href).pathname.split('/').pop();
    if (targetPage === page && !link.href.includes('?')) link.classList.add('active');
});
export const normalizeText = value => String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLocaleLowerCase('vi')
    .trim();
const hasVietnameseMarks = value => /[ăâđêôơưàáảãạầấẩẫậằắẳẵặèéẻẽẹềếểễệìíỉịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(value);
export const matchesSearch = (query, text) => {
    const marked = hasVietnameseMarks(query);
    const terms = (marked ? query.toLocaleLowerCase('vi').normalize('NFC') : normalizeText(query)).split(/\s+/).filter(Boolean);
    const source = marked ? String(text).toLocaleLowerCase('vi').normalize('NFC') : normalizeText(text);
    const words = source.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    return terms.every(term => words.some(word => word.startsWith(term)));
};
document.querySelector('#search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const next = new URLSearchParams(location.search);
    const q = new FormData(e.currentTarget).get('q')?.toString().trim() || '';
    if (q) next.set('q', q);
    else next.delete('q');
    const destination = new URL('products.html', location.href);
    destination.search = next.toString();
    location.assign(destination.href);
});
const searchForm = document.querySelector('#search-form');
const searchInput = searchForm?.querySelector('input[name="q"]');
if (searchForm && searchInput) {
    searchInput.value = params.get('q') || '';
    searchInput.setAttribute('role', 'combobox');
    searchInput.setAttribute('aria-autocomplete', 'list');
    searchInput.setAttribute('aria-expanded', 'false');
    const suggestionList = document.createElement('div');
    suggestionList.className = 'search-suggestions';
    suggestionList.id = 'search-suggestions';
    suggestionList.setAttribute('role', 'listbox');
    suggestionList.hidden = true;
    searchInput.setAttribute('aria-controls', suggestionList.id);
    searchForm.append(suggestionList);
    let activeSuggestion = -1;
    const closeSuggestions = () => { suggestionList.hidden = true; searchInput.setAttribute('aria-expanded', 'false'); searchInput.removeAttribute('aria-activedescendant'); activeSuggestion = -1; };
    const selectSuggestion = item => { location.href = item.product ? 'product-detail.html?id=' + item.product.id : 'products.html?q=' + encodeURIComponent(searchInput.value.trim()); };
    const renderSuggestions = () => {
        const query = searchInput.value.trim();
        suggestionList.replaceChildren();
        activeSuggestion = -1;
        if (!query) { closeSuggestions(); return; }
        const matches = products.filter(product => matchesSearch(query, product.name)).slice(0, 5);
        if (!matches.length) {
            const empty = document.createElement('div');
            empty.className = 'search-suggestion-empty';
            empty.textContent = 'Không tìm thấy gợi ý phù hợp';
            suggestionList.append(empty);
        }
        matches.forEach(product => {
            const option = document.createElement('button');
            option.type = 'button';
            option.className = 'search-suggestion';
            option.setAttribute('role', 'option');
            option.setAttribute('aria-selected', 'false');
            option.id = 'search-suggestion-' + product.id;
            const image = document.createElement('img');
            image.src = product.image;
            image.alt = '';
            image.onerror = () => { image.onerror = null; image.src = 'assets/images/product-fallback.svg'; };
            const copy = document.createElement('span');
            copy.className = 'search-suggestion-copy';
            const name = document.createElement('b');
            name.textContent = product.name;
            const meta = document.createElement('small');
            meta.textContent = product.province + ' · ' + product.category;
            copy.append(name, meta);
            const price = document.createElement('strong');
            price.textContent = money(product.price);
            option.append(image, copy, price);
            option.addEventListener('click', () => selectSuggestion({ product }));
            suggestionList.append(option);
        });
        const allResults = document.createElement('button');
        allResults.type = 'button';
        allResults.className = 'search-suggestion-all';
        allResults.setAttribute('role', 'option');
        allResults.setAttribute('aria-selected', 'false');
        allResults.id = 'search-suggestion-all';
        allResults.textContent = 'Tìm tất cả kết quả cho “' + query + '” →';
        allResults.addEventListener('click', () => selectSuggestion({ product: null }));
        suggestionList.append(allResults);
        suggestionList.hidden = false;
        searchInput.setAttribute('aria-expanded', 'true');
    };
    searchInput.addEventListener('input', renderSuggestions);
    searchInput.addEventListener('keydown', event => {
        const options = [...suggestionList.querySelectorAll('[role="option"]')];
        if (event.key === 'ArrowDown' && options.length) { event.preventDefault(); activeSuggestion = (activeSuggestion + 1) % options.length; }
        else if (event.key === 'ArrowUp' && options.length) { event.preventDefault(); activeSuggestion = (activeSuggestion - 1 + options.length) % options.length; }
        else if (event.key === 'Escape') { closeSuggestions(); return; }
        else if (event.key === 'Enter' && activeSuggestion >= 0 && options[activeSuggestion]) { event.preventDefault(); options[activeSuggestion].click(); return; }
        else return;
        options.forEach((option, index) => { const active = index === activeSuggestion; option.setAttribute('aria-selected', String(active)); option.classList.toggle('active', active); });
        searchInput.setAttribute('aria-activedescendant', options[activeSuggestion].id);
    });
    searchInput.addEventListener('blur', () => setTimeout(closeSuggestions, 140));
}
updateCartCount();

function renderAccountHeader() {
    const actions = document.querySelector('.head-actions');
    if (!actions || actions.querySelector('.account-area')) return;
    const user = getCurrentUser();
    document.body.classList.toggle('is-authenticated', Boolean(user));
    const sellerLink = actions.querySelector('.admin-action');
    if (sellerLink) {
        sellerLink.href = user?.role === 'seller'
            ? 'admin.html'
            : 'login.html?role=seller&next=admin.html';
        if (!user) sellerLink.title = 'Đăng nhập chủ gian hàng';
    }

    const area = document.createElement('div');
    area.className = 'account-area';
    if (!user) {
        const signIn = document.createElement('a');
        signIn.className = 'account-signin';
        signIn.href = 'login.html';
        signIn.textContent = 'Đăng nhập';
        const register = document.createElement('a');
        register.className = 'account-register';
        register.href = 'register.html';
        register.textContent = 'Đăng ký';
        area.append(signIn, register);
    } else {
        const details = document.createElement('details');
        details.className = 'account-dropdown';
        const summary = document.createElement('summary');
        const avatar = document.createElement('span');
        avatar.className = 'account-avatar';
        if (user.role === 'seller') {
            avatar.classList.add('account-avatar-store');
            avatar.setAttribute('aria-hidden', 'true');
            avatar.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18l-1.5-6h-15L3 10Z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg>';
        } else {
            avatar.textContent = user.fullName.split(/\s+/).slice(-2).map(part => part[0]).join('').toLocaleUpperCase('vi');
        }
        const identity = document.createElement('span');
        identity.className = 'account-identity';
        const greeting = document.createElement('small');
        greeting.textContent = user.role === 'customer' ? 'Tài khoản' : 'Chủ gian hàng';
        const name = document.createElement('b');
        name.textContent = user.fullName;
        identity.append(greeting, name);
        summary.append(avatar, identity);
        const menu = document.createElement('div');
        menu.className = 'account-panel';
        const addLink = (label, href) => {
            const link = document.createElement('a');
            link.textContent = label;
            link.href = href;
            menu.append(link);
        };
        if (user.role === 'customer') {
            addLink('Thông tin tài khoản', 'account.html');
            addLink('Lịch sử đơn hàng', 'account.html#orders');
        } else {
            addLink('Quản lý gian hàng', 'admin.html');
        }
        const signOut = document.createElement('button');
        signOut.type = 'button';
        signOut.textContent = 'Đăng xuất';
        signOut.addEventListener('click', () => {
            logout();
            location.assign('index.html');
        });
        menu.append(signOut);
        details.append(summary, menu);
        area.append(details);
    }
    actions.append(area);
}

renderAccountHeader();

const activeActionSelector = page === 'favorites.html'
    ? '.favorite-action'
    : page === 'cart.html'
        ? 'a[href="cart.html"]'
        : ['admin.html', 'admin-products.html', 'admin-data.html'].includes(page)
            ? '.admin-action'
            : '';
const activeAction = activeActionSelector
    ? document.querySelector(`.head-actions ${activeActionSelector}`)
    : null;
if (activeAction) {
    activeAction.classList.add('is-current');
    activeAction.setAttribute('aria-current', 'page');
}

function renderMobileMenu() {
    const header = document.querySelector('.header');
    const headrow = header?.querySelector('.headrow');
    const actions = headrow?.querySelector('.head-actions');
    const nav = header?.querySelector('.nav');
    if (!header || !headrow || !actions || !nav || header.querySelector('.mobile-menu-toggle')) return;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mobile-menu-toggle';
    toggle.setAttribute('aria-controls', 'mobile-menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Mở menu');
    toggle.innerHTML = '<span></span><span></span><span></span>';

    const menu = document.createElement('div');
    menu.className = 'mobile-menu';
    menu.id = 'mobile-menu';
    menu.hidden = true;
    menu.setAttribute('aria-label', 'Menu chính');

    const actionsHeading = document.createElement('p');
    actionsHeading.className = 'mobile-menu-heading';
    actionsHeading.textContent = 'Tài khoản & mua sắm';
    const mobileActions = document.createElement('div');
    mobileActions.className = 'mobile-menu-actions';
    [...actions.children].forEach(item => mobileActions.append(item.cloneNode(true)));

    const navHeading = document.createElement('p');
    navHeading.className = 'mobile-menu-heading';
    navHeading.textContent = 'Khám phá VietSpecialty';
    const mobileNav = nav.cloneNode(true);
    mobileNav.classList.remove('nav');
    mobileNav.classList.add('mobile-menu-nav');
    mobileNav.setAttribute('aria-label', 'Điều hướng chính');

    menu.append(actionsHeading, mobileActions, navHeading, mobileNav);
    headrow.append(toggle);
    header.append(menu);

    const closeMenu = () => {
        menu.hidden = true;
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Mở menu');
    };
    window.matchMedia('(max-width: 767px)').addEventListener('change', closeMenu);
    toggle.addEventListener('click', () => {
        const open = menu.hidden;
        menu.hidden = !open;
        toggle.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    });
    menu.addEventListener('click', event => {
        if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !menu.hidden) {
            closeMenu();
            toggle.focus();
        }
    });
    mobileActions.querySelector('.account-panel button')?.addEventListener('click', () => {
        logout();
        location.assign('index.html');
    });
    updateCartCount();
}

renderMobileMenu();
