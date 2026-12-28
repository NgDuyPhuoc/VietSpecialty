export function getCart() {
  try {
    const items = JSON.parse(localStorage.getItem('vs-cart') || '[]');
    return Array.isArray(items)
      ? items.filter(item => item && item.id != null && Number.isFinite(Number(item.qty)) && Number(item.qty) > 0)
      : [];
  } catch {
    return [];
  }
}

export function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(element => { element.textContent = count; });
}

export function addCart(id, quantity = 1) {
  const items = getCart();
  const item = items.find(entry => entry.id === id);
  if (item) item.qty += quantity;
  else items.push({ id, qty: quantity });
  localStorage.setItem('vs-cart', JSON.stringify(items));
  updateCartCount();
  const toast = document.querySelector('#toast');
  if (!toast) return;
  toast.textContent = 'Đã thêm sản phẩm vào giỏ hàng!';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

export function getFavorites() {
  try { return JSON.parse(localStorage.getItem('vs-favorites') || '[]'); }
  catch { return []; }
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index >= 0) favorites.splice(index, 1);
  else favorites.push(id);
  localStorage.setItem('vs-favorites', JSON.stringify(favorites));
  return index < 0;
}
