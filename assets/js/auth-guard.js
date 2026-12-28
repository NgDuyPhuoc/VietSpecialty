import { getCurrentUser } from './auth.js';

//thực hiện kiểm tra và chuyển trang
export function requireRole(allowedRoles, intendedRole = 'customer') {
    const user = getCurrentUser();
    if (user && allowedRoles.includes(user.role)) return true;
    if (user) {
        location.replace('index.html?access=denied');
        return false;
    }
    const next = location.pathname.split('/').pop() + location.search + location.hash;
    location.replace(`login.html?role=${encodeURIComponent(intendedRole)}&next=${encodeURIComponent(next)}`);
    return false;
}
