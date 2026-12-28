import { page } from "./common.js";
import { requireRole } from "./auth-guard.js";
import { initAosAnimations } from "./aos-init.js";

const pageScripts = {
    'index.html': "./pages/home.js",
    'products.html': "./pages/catalog.js",
    'product-detail.html': "./pages/detail.js",
    'cart.html': "./pages/cart.js",
    'provinces.html': "./pages/regions.js",
    'stores.html': "./pages/stores.js",
    'favorites.html': "./pages/favorites.js",
    'admin.html': "./pages/admin.js",
    'admin-products.html': "./pages/admin.js",
    'admin-data.html': "./pages/admin.js",
    'login.html': "./pages/login.js",
    'register.html': "./pages/register.js",
    'account.html': "./pages/account.js",
    'checkout.html': "./pages/checkout.js"
};

//quy định trang nào cần vai trò nào
const sellerPages = ['admin.html', 'admin-products.html', 'admin-data.html'];
const restrictedRoles = sellerPages.includes(page) ? ['seller']
    : ['account.html', 'checkout.html'].includes(page) ? ['customer'] : null;
const intendedRole = sellerPages.includes(page) ? 'seller' : 'customer';
const pageScript = pageScripts[page];
if (pageScript && (!restrictedRoles || requireRole(restrictedRoles, intendedRole))) {
    await import(pageScript);
    initAosAnimations();
}
