import { products } from '../../data/products.js';
import { getCurrentUser } from './auth.js';

export const ORDER_KEY = 'vs-orders';
export const STATUS = {
    pending: 'Đang xử lý',
    shipping: 'Đang vận chuyển',
    done: 'Đã hoàn thành',
    cancelled: 'Đã hủy'
};

function readOrders() {
    const data = JSON.parse(localStorage.getItem(ORDER_KEY) ?? '[]');
    if (!Array.isArray(data)) throw new Error('Không đọc được dữ liệu đơn hàng.');
    return data;
}

// Older orders only have one status. Use it until a store's first update.
function groupByStore(order) {
    const groups = new Map();
    for (const item of order.items) {
        const store = item.store || products.find(p => p.id === item.id)?.store || 'Chưa rõ cửa hàng';
        if (!groups.has(store)) {
            const saved = order.shipments?.find(part => part.store === store);
            groups.set(store, {
                store, status: saved?.status || order.status || STATUS.pending,
                hidden: Boolean(saved?.hidden), items: [], storeTotal: 0
            });
        }
        const part = groups.get(store);
        part.items.push(item);
        part.storeTotal += Number(item.price || 0) * Number(item.qty || 0);
    }
    return [...groups.values()];
}

export function placeCustomerOrder({ customer, recipient, items, subtotal, shipping, total }) {
    if (!customer?.id || customer.role !== 'customer') throw new Error('Vui lòng đăng nhập bằng tài khoản khách hàng để đặt hàng.');
    if (!Array.isArray(items) || !items.length) throw new Error('Giỏ hàng đang trống.');
    if (!recipient?.fullName || !recipient?.phone || !recipient?.address || !recipient?.province) throw new Error('Vui lòng điền đầy đủ thông tin nhận hàng.');
    const order = {
        id: `VS${Date.now().toString(36).toUpperCase()}${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
        customerId: customer.id, customerName: customer.fullName, recipient: { ...recipient },
        items: items.map(item => ({ ...item })), subtotal, shipping, total,
        paymentMethod: 'COD', status: STATUS.pending, createdAt: new Date().toISOString()
    };
    order.shipments = groupByStore(order).map(({ store, status }) => ({ store, status }));
    const orders = readOrders();
    orders.unshift(order);
    try { localStorage.setItem(ORDER_KEY, JSON.stringify(orders)); }
    catch { throw new Error('Trình duyệt không thể lưu đơn hàng. Vui lòng kiểm tra dung lượng lưu trữ rồi thử lại.'); }
    return order;
}

export function getCustomerOrders(customerId) {
    return readOrders().filter(order => order.customerId === customerId).map(order => {
        const groups = groupByStore(order);
        const active = groups.filter(part => part.status !== STATUS.cancelled);
        const payable = active.length === groups.length ? order.total
            : active.length ? active.reduce((sum, part) => sum + part.storeTotal, Number(order.shipping || 0)) : 0;
        return { ...order, groups, payable };
    });
}

export function getSellerOrders(storeName) {
    if (!storeName) return [];
    return readOrders().flatMap(order => {
        const part = groupByStore(order).find(group => group.store === storeName);
        if (!part) return [];
        const { id, createdAt, recipient, customerName } = order;
        return [{ id, createdAt, recipient, customerName, ...part }];
    });
}

export function nextStatuses(role, status) {
    if (status === STATUS.pending) {
        if (role === 'seller') return [STATUS.shipping, STATUS.cancelled];
        if (role === 'customer') return [STATUS.cancelled];
    }
    if (status === STATUS.shipping && ['seller', 'customer'].includes(role)) return [STATUS.done];
    return [];
}

export function updateShipment(orderId, store, action, expectedStatus) {
    const user = getCurrentUser();
    const orders = readOrders();
    const order = orders.find(entry => entry.id === orderId);
    const seller = user?.role === 'seller' && user.storeName === store;
    if (!order || !(seller || (user?.role === 'customer' && user.id === order.customerId))) {
        throw new Error('Bạn không có quyền cập nhật đơn này.');
    }
    const groups = groupByStore(order);
    const part = groups.find(group => group.store === store);
    if (!part || part.status !== expectedStatus) throw new Error('Trạng thái đã thay đổi. Vui lòng kiểm tra lại đơn.');
    if (seller && part.status === STATUS.cancelled && ['hide', 'restore'].includes(action)) {
        part.hidden = action === 'hide';
    } else {
        if (!nextStatuses(user.role, part.status).includes(action)) throw new Error('Không thể đổi sang trạng thái này.');
        part.status = action;
    }
    order.shipments = groups.map(({ store, status, hidden }) => ({ store, status, hidden }));
    const states = new Set(groups.map(group => group.status));
    order.status = states.size === 1 ? part.status : 'Theo từng cửa hàng';
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}
