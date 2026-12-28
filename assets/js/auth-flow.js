export function safeReturnPath(value, fallback = 'index.html') {
    if (!value) return fallback;
    try {
        const url = new URL(value, location.origin);
        const page = url.pathname.split('/').pop();
        const allowedPages = new Set(['index.html', 'products.html', 'product-detail.html', 'cart.html', 'favorites.html', 'checkout.html', 'account.html', 'provinces.html', 'stores.html']);
        if (url.origin !== location.origin || !allowedPages.has(page)) return fallback;
        return url.pathname + url.search + url.hash;
    } catch {
        return fallback;
    }
}
