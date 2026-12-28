const ACCOUNT_KEY = 'vs-accounts';
const SESSION_KEY = 'vs-auth-session';
const PASSWORD_ITERATIONS = 180000;

// Seeded demo accounts: credentials are hashes only. Client-side auth is for demonstration, not production security.
const demoAccounts = [
    {
        id: 'seller-bacbo',
        role: 'seller',
        fullName: 'Quản lý Tinh Hoa Bắc Bộ',
        email: 'bacbo@vietspecialty.vn',
        storeName: 'Tinh Hoa Bắc Bộ',
        phone: '',
        passwordSalt: '11111111111111111111111111111111',
        passwordHash: '6aff030e426fa61a2c839e5d0a188511b4de03470c6e889b48c88152f587efe5',
        passwordIterations: PASSWORD_ITERATIONS
    },
    {
        id: 'seller-mientrung',
        role: 'seller',
        fullName: 'Quản lý Đặc Sản Miền Trung',
        email: 'mientrung@vietspecialty.vn',
        storeName: 'Đặc Sản Miền Trung',
        phone: '',
        passwordSalt: '22222222222222222222222222222222',
        passwordHash: 'b629afa6fbada134a215991768e34b6bafdb7bc01558d155dade152823e16999',
        passwordIterations: PASSWORD_ITERATIONS
    },
    {
        id: 'seller-phuongnam',
        role: 'seller',
        fullName: 'Quản lý Đặc Sản Phương Nam',
        email: 'phuongnam@vietspecialty.vn',
        storeName: 'Đặc Sản Phương Nam',
        phone: '',
        passwordSalt: '33333333333333333333333333333333',
        passwordHash: '69e752d55c3de455fc4cadbff342da10cec8098e17c763a12324d34a3494c427',
        passwordIterations: PASSWORD_ITERATIONS
    }
];

const readStoredAccounts = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || '[]');
        const accounts = Array.isArray(stored) ? stored.filter(account => account && account.id && ['customer', 'seller'].includes(account.role)) : [];
        if (Array.isArray(stored) && accounts.length !== stored.length) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
        return accounts;
    } catch {
        return [];
    }
};

const allAccounts = () => [...demoAccounts, ...readStoredAccounts()];
const normalizeEmail = email => String(email || '').trim().toLocaleLowerCase('vi');
const toHex = bytes => [...new Uint8Array(bytes)].map(value => value.toString(16).padStart(2, '0')).join('');
const fromHex = value => new Uint8Array(String(value).match(/.{2}/g)?.map(byte => Number.parseInt(byte, 16)) || []);

async function derivePasswordHash(password, salt, iterations = PASSWORD_ITERATIONS) {
    if (!globalThis.crypto?.subtle) throw new Error('Trình duyệt cần chạy trên localhost/HTTPS để bật bảo vệ mật khẩu.');
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256));
}

function safeUser(account) {
    if (!account) return null;
    return { id: account.id, role: account.role, fullName: account.fullName, email: account.email, phone: account.phone || '', storeName: account.storeName || '' };
}

function readSession() {
    for (const storage of [sessionStorage, localStorage]) {
        try {
            const session = JSON.parse(storage.getItem(SESSION_KEY) || 'null');
            if (session?.userId) return session;
        } catch { /* Ignore malformed local session data. */ }
    }
    return null;
}

export function getCurrentUser() {
    const session = readSession();
    if (!session) return null;
    const account = allAccounts().find(item => item.id === session.userId);
    if (!account) { logout(); return null; }
    return safeUser(account);
}

function saveSession(account, remember) {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    const value = JSON.stringify({ userId: account.id, createdAt: new Date().toISOString() });
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, value);
}

//Kiểm tra khi đăng nhập
export async function loginAccount(email, password, requestedRole = 'customer', remember = false) {
    const account = allAccounts().find(item => item.email === normalizeEmail(email));
    const allowed = requestedRole === 'seller' ? account?.role === 'seller' && Boolean(account.storeName) : account?.role === 'customer';
    if (!account || !allowed) throw new Error('Email hoặc loại tài khoản không đúng.');
    const actualHash = await derivePasswordHash(password, fromHex(account.passwordSalt), account.passwordIterations);
    if (actualHash.length !== account.passwordHash.length) throw new Error('Email hoặc mật khẩu không đúng.');
    let difference = 0;
    for (let index = 0; index < actualHash.length; index++) difference |= actualHash.charCodeAt(index) ^ account.passwordHash.charCodeAt(index);
    if (difference !== 0) throw new Error('Email hoặc mật khẩu không đúng.');
    saveSession(account, remember);
    return safeUser(account);
}

export async function registerCustomer({ fullName, email, phone, password }) {
    const cleanName = String(fullName || '').trim();
    const cleanEmail = normalizeEmail(email);
    const cleanPhone = String(phone || '').trim();
    if (!cleanName || !cleanEmail || !cleanPhone || !password) throw new Error('Vui lòng điền đầy đủ thông tin bắt buộc.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Email chưa đúng định dạng.');
    if (allAccounts().some(account => account.email === cleanEmail)) throw new Error('Email này đã được đăng ký.');
    if (String(password).length < 8) throw new Error('Mật khẩu cần có ít nhất 8 ký tự.');
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const passwordHash = await derivePasswordHash(password, salt);
    const account = {
        id: `customer-${crypto.randomUUID()}`,
        role: 'customer',
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        passwordSalt: toHex(salt),
        passwordHash,
        passwordIterations: PASSWORD_ITERATIONS,
        createdAt: new Date().toISOString()
    };
    const accounts = readStoredAccounts();
    accounts.push(account);
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
    return safeUser(account);

}

export function updateCustomerProfile({ fullName, phone }) {
    const user = getCurrentUser();
    if (!user || user.role !== 'customer') throw new Error('Chỉ khách hàng mới có thể cập nhật thông tin này.');
    const cleanName = String(fullName || '').trim();
    const cleanPhone = String(phone || '').trim();
    if (!cleanName || !cleanPhone) throw new Error('Họ tên và số điện thoại không được để trống.');
    const accounts = readStoredAccounts();
    const account = accounts.find(item => item.id === user.id);
    if (!account) throw new Error('Không tìm thấy tài khoản cần cập nhật.');
    account.fullName = cleanName;
    account.phone = cleanPhone;
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
    return safeUser(account);
}

export function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
}

export function isRole(...roles) {
    const user = getCurrentUser();
    return Boolean(user && roles.includes(user.role));
}
