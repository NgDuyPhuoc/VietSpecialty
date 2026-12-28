import { loginAccount, getCurrentUser } from '../auth.js';
import { safeReturnPath } from '../auth-flow.js';

const params = new URLSearchParams(location.search);
const form = document.querySelector('#login-form');
const roleInput = document.querySelector('#login-role');
const message = document.querySelector('#auth-message');
const registerLink = document.querySelector('#register-link');
const forgotLink = document.querySelector('#forgot-link');
const demoHint = document.querySelector('#demo-hint');
const heading = document.querySelector('#login-heading');
const submit = form.querySelector('[type="submit"]');
const next = safeReturnPath(params.get('next'));
if (next !== 'index.html') registerLink.href = 'register.html?next=' + encodeURIComponent(next);

function setRole(role) {
    roleInput.value = role;
    document.querySelectorAll('[data-role-choice]').forEach(button => {
        const selected = button.dataset.roleChoice === role;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
    });
    const sellerMode = role === 'seller';
    heading.textContent = sellerMode ? 'Đăng nhập chủ gian hàng' : 'Chào mừng bạn trở lại';
    submit.textContent = sellerMode ? 'Vào không gian gian hàng' : 'Đăng nhập';
    registerLink.hidden = sellerMode;
    forgotLink.hidden = sellerMode;
    demoHint.hidden = !sellerMode;
    message.textContent = '';
}

setRole(params.get('role') === 'seller' ? 'seller' : 'customer');
document.querySelectorAll('[data-role-choice]').forEach(button => button.addEventListener('click', () => setRole(button.dataset.roleChoice)));
document.querySelector('#toggle-password').addEventListener('click', event => {
    const field = form.elements.password;
    const visible = field.type === 'password';
    field.type = visible ? 'text' : 'password';
    event.currentTarget.setAttribute('aria-label', visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
    event.currentTarget.textContent = visible ? 'Ẩn' : 'Hiện';
});
forgotLink.addEventListener('click', event => {
    event.preventDefault();
    message.textContent = 'Chức năng đặt lại mật khẩu đang mô phỏng; website chưa có email/backend để gửi liên kết khôi phục.';
    message.className = 'auth-message is-info';
});

//xác định vai trò
form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    message.textContent = 'Đang kiểm tra thông tin…';
    message.className = 'auth-message is-info';
    try {
        const user = await loginAccount(form.elements.email.value, form.elements.password.value, roleInput.value, form.elements.remember.checked);
        location.assign(user.role === 'seller' ? 'admin.html' : next);
    } catch (error) {
        message.textContent = error.message || 'Không thể đăng nhập. Vui lòng thử lại.';
        message.className = 'auth-message is-error';
        submit.disabled = false;
    }
});

const current = getCurrentUser();
if (current) {
    message.textContent = `Bạn đang đăng nhập với tài khoản ${current.email}. Nếu muốn đổi tài khoản, hãy đăng xuất trước.`;
    message.className = 'auth-message is-info';
}
