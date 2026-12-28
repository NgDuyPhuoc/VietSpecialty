import { getCurrentUser, updateCustomerProfile } from '../auth.js';
import { money } from '../catalog.js';
import { getCustomerOrders, nextStatuses, updateShipment, STATUS, ORDER_KEY } from '../orders.js';
import { products } from '../../../data/products.js';

const user = getCurrentUser();
const form = document.querySelector('#profile-form');
const message = document.querySelector('#profile-message');
document.querySelectorAll('.account-name').forEach(element => { element.textContent = user.fullName; });
form.elements.fullName.value = user.fullName;
form.elements.email.value = user.email;
form.elements.phone.value = user.phone;
form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    try {
        const updated = updateCustomerProfile({ fullName: form.elements.fullName.value, phone: form.elements.phone.value });
        document.querySelectorAll('.account-name').forEach(element => { element.textContent = updated.fullName; });
        document.querySelectorAll('.account-identity b').forEach(headerName => { headerName.textContent = updated.fullName; });
        document.querySelectorAll('.account-avatar:not(.account-avatar-store)').forEach(headerAvatar => { headerAvatar.textContent = updated.fullName.split(/\s+/).slice(-2).map(part => part[0]).join('').toLocaleUpperCase('vi'); });
        message.textContent = 'Đã cập nhật thông tin tài khoản.';
        message.className = 'auth-message is-success';
    } catch (error) {
        message.textContent = error.message;
        message.className = 'auth-message is-error';
    }
});

function renderOrders() {
    const mine = getCustomerOrders(user.id);
    const root = document.querySelector('#order-history');
    root.replaceChildren();
    if (!mine.length) {
        const empty = document.createElement('p');
        empty.className = 'account-empty';
        empty.textContent = 'Bạn chưa có đơn hàng nào.';
        root.append(empty);
        return;
    }
    mine.forEach(order => {
        const card = document.createElement('article');
        card.className = 'order-card';
        const time = document.createElement('small');
        time.textContent = order.id + ' · ' + new Date(order.createdAt).toLocaleString('vi-VN');
        card.append(time);
        order.groups.forEach(part => {
            const head = document.createElement('div');
            head.className = 'order-card-head';
            const name = document.createElement('b');
            name.textContent = part.store;
            const status = document.createElement('span');
            status.className = 'order-status';
            if (part.status === STATUS.cancelled) status.classList.add('is-cancelled');
            status.textContent = part.status;
            head.append(name, status);
            const items = document.createElement('div');
            items.className = 'order-items';
            part.items.forEach(item => {
                const product = products.find(entry => entry.id === item.id);
                const row = document.createElement('div');
                row.className = 'order-item';
                const image = document.createElement('img');
                image.src = item.image || product?.image || 'assets/images/product-fallback.svg';
                image.alt = item.name || product?.name || 'Sản phẩm';
                image.loading = 'lazy';
                const details = document.createElement('span');
                details.className = 'order-item-details';
                const name = document.createElement('b');
                name.textContent = item.name || product?.name || 'Sản phẩm';
                const quantity = document.createElement('small');
                quantity.textContent = `Số lượng: ${item.qty}`;
                details.append(name, quantity);
                const price = document.createElement('strong');
                price.textContent = money((item.price || product?.price || 0) * item.qty);
                row.append(image, details, price);
                items.append(row);
            });
            card.append(head, items);
            for (const action of nextStatuses('customer', part.status)) {
                const cancel = action === STATUS.cancelled;
                const button = document.createElement('button');
                button.className = 'shipment-button' + (cancel ? ' is-cancelled' : '');
                button.textContent = cancel ? 'Hủy đơn' : 'Đã nhận hàng';
                button.onclick = () => {
                    const question = cancel ? 'Hủy các sản phẩm của ' : 'Xác nhận đã nhận hàng từ ';
                    if (!confirm(question + part.store + '?')) return;
                    try {
                        updateShipment(order.id, part.store, action, part.status);
                    } catch (error) {
                        alert(error.message);
                    }
                    renderOrders();
                };
                card.append(button);
            }
        });
        const total = document.createElement('strong');
        total.textContent = 'Tổng thanh toán: ' + money(order.payable);
        card.append(total);
        root.append(card);
    });
}
window.addEventListener('storage', event => {
    if (event.key === ORDER_KEY) renderOrders();
});
renderOrders();
