import { products, seedProductIds } from "../../../data/products.js";
import { page, normalizeText } from "../common.js";
import { money } from "../catalog.js";
import { getCurrentUser } from "../auth.js";
import { getSellerOrders, nextStatuses, updateShipment, STATUS, ORDER_KEY } from "../orders.js";

//lọc dữ liệu của từng gian hàng
const user = getCurrentUser();
const storeProducts = products.filter(product => product.store === user?.storeName);

const main = document.querySelector('#page-content');

document.body.classList.add('admin-page');
main.append(document.querySelector('#page-template').content.cloneNode(true));
if (page === 'admin.html') {
    document.querySelector('#seller-store-heading').textContent = user.storeName;
    document.querySelector('#overview-product-total').textContent = storeProducts.length;
    document.querySelector('#overview-category-total').textContent = new Set(storeProducts.map(product => product.category)).size;

    const orderList = document.querySelector('#seller-order-list');
    const filter = document.querySelector('#order-filter');
    filter.add(new Option('Tất cả trừ đơn đã hủy', 'active'));
    for (const value of Object.values(STATUS)) filter.add(new Option(value, value));
    filter.add(new Option('Đã ẩn', 'hidden'));

    function changeOrder(order, action, question) {
        if (question && !confirm(question)) return;
        try {
            updateShipment(order.id, user.storeName, action, order.status);
        } catch (error) {
            alert(error.message);
        }
        renderOrders();
    }

    function renderOrders() {
        const all = getSellerOrders(user.storeName);
        const active = all.filter(order => order.status !== STATUS.cancelled);
        document.querySelector('#overview-order-total').textContent = active.length;
        document.querySelector('#overview-order-value').textContent = money(active.reduce((sum, order) => sum + order.storeTotal, 0));
        const orders = filter.value === 'active' ? active : all.filter(order =>
            filter.value === 'hidden' ? order.hidden : !order.hidden && order.status === filter.value
        );
        document.querySelector('#order-count').textContent = orders.length + ' đơn';
        orderList.replaceChildren();
        if (!orders.length) {
            const empty = document.createElement('p');
            empty.className = 'admin-order-empty';
            empty.textContent = 'Chưa có đơn hàng trong mục này.';
            orderList.append(empty);
        }
        orders.forEach(order => {
            const card = document.createElement('article');
            card.className = 'admin-order-card';
            const header = document.createElement('div');
            header.className = 'admin-order-head';
            const date = document.createElement('b');
            date.textContent = order.id + ' · ' + new Date(order.createdAt).toLocaleString('vi-VN');
            const choices = nextStatuses('seller', order.status);
            const status = document.createElement(choices.length ? 'select' : 'span');
            if (choices.length) {
                status.className = 'shipment-select';
                status.setAttribute('aria-label', 'Trạng thái đơn ' + order.id);
                for (const value of [order.status, ...choices]) status.add(new Option(value, value));
                status.onchange = () => {
                    const action = status.value;
                    status.value = order.status;
                    changeOrder(order, action, 'Chuyển đơn ' + order.id + ' sang “' + action + '”?');
                };
            } else {
                status.textContent = order.status;
                if (order.status === STATUS.cancelled) status.className = 'is-cancelled';
            }
            header.append(date, status);
            const customer = document.createElement('p');
            const recipient = order.recipient || {};
            customer.textContent = `Người nhận: ${recipient.fullName || order.customerName || 'Khách hàng'} · ${recipient.phone || 'Chưa có số điện thoại'}`;
            const address = document.createElement('p');
            address.textContent = `Địa chỉ: ${[recipient.address, recipient.province].filter(Boolean).join(', ') || 'Chưa có địa chỉ'}`;
            const items = document.createElement('div');
            items.className = 'admin-order-items';
            order.items.forEach(item => {
                const row = document.createElement('div');
                row.className = 'admin-order-item';
                const image = document.createElement('img');
                image.src = item.image || products.find(product => product.id === item.id)?.image || 'assets/images/product-fallback.svg';
                image.alt = item.name || 'Sản phẩm';
                const title = document.createElement('span');
                title.textContent = `${item.name} × ${item.qty}`;
                const price = document.createElement('b');
                price.textContent = money(Number(item.price || 0) * Number(item.qty || 0));
                row.append(image, title, price);
                items.append(row);
            });
            const sum = document.createElement('strong');
            sum.textContent = `Giá trị sản phẩm của cửa hàng: ${money(order.storeTotal)}`;
            card.append(header, customer, address, items, sum);
            if (order.status === STATUS.cancelled) {
                const button = document.createElement('button');
                button.className = 'shipment-button';
                button.textContent = order.hidden ? 'Khôi phục' : 'Ẩn đơn';
                button.onclick = () => order.hidden
                    ? changeOrder(order, 'restore')
                    : changeOrder(order, 'hide', 'Ẩn đơn khỏi danh sách của cửa hàng? Bạn có thể khôi phục trong mục Đã ẩn.');
                card.append(button);
            }
            orderList.append(card);
        });
    }

    filter.onchange = renderOrders;
    window.addEventListener('storage', event => {
        if (event.key === ORDER_KEY) renderOrders();
    });
    renderOrders();
} else if (page === 'admin-data.html') {
    let editState = { items: [], removed: [] };
    try { editState = JSON.parse(localStorage.getItem('vs-product-edits') || '{"items":[],"removed":[]}'); } catch { }
    const items = Array.isArray(editState.items) ? editState.items : [];
    const removed = Array.isArray(editState.removed) ? editState.removed : [];
    const storeIds = new Set(storeProducts.map(product => product.id));
    const baseIds = new Set([...storeIds, ...items.filter(product => product.store === user.storeName).map(product => product.id)].filter(id => seedProductIds.has(id)));
    document.querySelector('#data-sample-count').textContent = baseIds.size;
    document.querySelector('#data-added-count').textContent = items.filter(product => product.store === user.storeName && !seedProductIds.has(product.id)).length;
    document.querySelector('#data-edited-count').textContent = items.filter(product => product.store === user.storeName && seedProductIds.has(product.id)).length;
    document.querySelector('#data-removed-count').textContent = removed.filter(id => storeIds.has(id)).length;
} else {
    const body = document.querySelector('tbody');
    const searchField = document.querySelector('#admin-search');
    const categoryFilter = document.querySelector('#admin-category-filter');
    const refresh = () => {
        const query = normalizeText(searchField.value);
        const category = categoryFilter.value;
        const visible = storeProducts.filter(product => (!category || product.category === category) && (!query || normalizeText(product.name).includes(query)));
        body.replaceChildren();
        document.querySelector('#admin-visible-count').textContent = 'Hiển thị ' + visible.length + ' / ' + storeProducts.length + ' sản phẩm';
        [...new Set(storeProducts.map(product => product.category))].sort((a, b) => a.localeCompare(b, 'vi')).forEach(name => {
            if (![...categoryFilter.options].some(option => option.value === name)) categoryFilter.add(new Option(name, name));
        });
        [...categoryFilter.options].slice(1).forEach(option => { if (!storeProducts.some(product => product.category === option.value)) option.remove(); });
        visible.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = '<td><div class="admin-product-cell"><img class="admin-product-thumb" alt=""><span class="admin-product-name"></span></div></td><td><span class="admin-category-pill"></span></td><td class="admin-price"></td><td><span class="admin-status">Đang bán</span></td>';
            row.querySelector('.admin-product-thumb').src = product.image;
            row.querySelector('.admin-product-thumb').alt = product.name;
            row.querySelector('.admin-product-thumb').onerror = event => { event.currentTarget.onerror = null; event.currentTarget.src = 'assets/images/product-fallback.svg'; };
            row.querySelector('.admin-product-name').textContent = product.name;
            row.querySelector('.admin-category-pill').textContent = product.category;
            row.querySelector('.admin-price').textContent = money(product.price);
            body.append(row);
        });
        if (!visible.length) {
            const row = document.createElement('tr');
            row.innerHTML = '<td class="admin-empty-row" colspan="4"></td>';
            row.firstElementChild.textContent = storeProducts.length ? 'Không tìm thấy sản phẩm phù hợp với bộ lọc.' : 'Cửa hàng chưa có sản phẩm.';
            body.append(row);
        }
    };
    searchField.addEventListener('input', refresh);
    categoryFilter.addEventListener('change', refresh);
    refresh();
}
