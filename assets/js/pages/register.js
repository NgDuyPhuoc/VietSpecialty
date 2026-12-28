import { registerCustomer, loginAccount } from '../auth.js';
import { safeReturnPath } from '../auth-flow.js';

const form = document.querySelector('#register-form');
const message = document.querySelector('#auth-message');
const submit = form.querySelector('[type="submit"]');
const params = new URLSearchParams(location.search);
const loginLink = document.querySelector('#login-link');
const next = safeReturnPath(params.get('next'));
if (next !== 'index.html') loginLink.href = `login.html?next=${encodeURIComponent(next)}`;

document.querySelector('#toggle-password').addEventListener('click', event => {
    const field = form.elements.password;
    const visible = field.type === 'password';
    field.type = visible ? 'text' : 'password';
    form.elements.confirmPassword.type = visible ? 'text' : 'password';
    event.currentTarget.setAttribute('aria-label', visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
    event.currentTarget.textContent = visible ? 'Ẩn' : 'Hiện';
});

form.addEventListener('submit', async event => {
    event.preventDefault();
    form.elements.confirmPassword.setCustomValidity(form.elements.password.value === form.elements.confirmPassword.value ? '' : 'Mật khẩu xác nhận chưa khớp.');
    if (!form.reportValidity()) return;
    submit.disabled = true;
    message.textContent = 'Đang tạo tài khoản…';
    message.className = 'auth-message is-info';
    try {
        await registerCustomer({
            fullName: form.elements.fullName.value,
            email: form.elements.email.value,
            phone: form.elements.phone.value,
            password: form.elements.password.value
        });
        await loginAccount(form.elements.email.value, form.elements.password.value, 'customer', true);
        location.assign(next);
    } catch (error) {
        message.textContent = error.message || 'Không thể tạo tài khoản. Vui lòng thử lại.';
        message.className = 'auth-message is-error';
        submit.disabled = false;
    }
});
