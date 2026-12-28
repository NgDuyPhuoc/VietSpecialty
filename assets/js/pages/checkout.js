import { products } from '../../../data/products.js';
import { getCurrentUser } from '../auth.js';
import { money } from '../catalog.js';
import { getCart, updateCartCount } from '../cart.js';
import { placeCustomerOrder } from '../orders.js';

const user = getCurrentUser();
const form = document.querySelector('#checkout-form');
const summary = document.querySelector('#checkout-lines');
const empty = document.querySelector('#checkout-empty');
const submit = form.querySelector('[type="submit"]');
const message = document.querySelector('#checkout-message');
const cartItems = getCart().map(item => ({ ...item, product: products.find(product => product.id === item.id) })).filter(item => item.product);
const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
const shipping = subtotal === 0 || subtotal >= 500000 ? 0 : 30000;

form.elements.fullName.value = user.fullName;
form.elements.phone.value = user.phone;
form.elements.email.value = user.email;

document.querySelector('#checkout-subtotal').textContent = money(subtotal);
document.querySelector('#checkout-shipping').textContent = shipping ? money(shipping) : 'Miễn phí';
document.querySelector('#checkout-total').textContent = money(subtotal + shipping);

cartItems.forEach(item => {
    const row = document.createElement('div');
    row.className = 'checkout-line';
    const image = document.createElement('img');
    image.src = item.product.image;
    image.alt = '';
    const title = document.createElement('span');
    title.textContent = `${item.product.name} × ${item.qty}`;
    const price = document.createElement('b');
    price.textContent = money(item.product.price * item.qty);
    row.append(image, title, price);
    summary.append(row);
});

if (!cartItems.length) {
    document.querySelector('.checkout-grid').hidden = true;
    empty.hidden = false;
}

form.addEventListener('submit', event => {
    event.preventDefault();
    message.textContent = '';
    message.className = 'auth-message';
    if (!form.reportValidity()) return;
    if (!cartItems.length) {
        message.textContent = 'Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước khi đặt hàng.';
        message.classList.add('is-error');
        return;
    }
    submit.disabled = true;
    submit.textContent = 'Đang tạo đơn hàng…';
    try {
        const order = placeCustomerOrder({
            customer: user,
            recipient: {
                fullName: form.elements.fullName.value.trim(),
                phone: form.elements.phone.value.trim(),
                email: user.email,
                address: form.elements.address.value.trim(),
                province: form.elements.province.value.trim()
            },
            items: cartItems.map(item => ({ id: item.product.id, name: item.product.name, image: item.product.image, price: item.product.price, qty: item.qty, store: item.product.store })),
            subtotal, shipping, total: subtotal + shipping
        });
        localStorage.removeItem('vs-cart');
        updateCartCount();
        document.querySelector('.checkout-grid').hidden = true;
        document.querySelector('#order-number').textContent = order.id;
        document.querySelector('#checkout-success').hidden = false;
    } catch (error) {
        message.textContent = error.message || 'Không thể lưu đơn hàng. Vui lòng thử lại.';
        message.classList.add('is-error');
        submit.disabled = false;
        submit.textContent = 'Xác nhận đặt hàng';
    }
});
