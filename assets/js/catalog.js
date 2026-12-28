import { addCart, getFavorites, toggleFavorite } from "./cart.js";
export const money = value => new Intl.NumberFormat('vi-VN').format(value) + '₫';

export function renderProducts(items, target = document.querySelector('#products')) {
  if (!target) return;
  const template = document.querySelector('#product-card-template');
  if (!template) return;
  target.replaceChildren();
  items.forEach(product => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelectorAll('.product-link').forEach(link => { link.href = 'product-detail.html?id=' + product.id; });
    const image = card.querySelector('img');
    image.src = product.image;
    image.alt = product.name;
    image.onerror = () => { image.onerror = null; image.src = 'assets/images/product-fallback.svg'; };
    card.querySelector('.tag').textContent = product.tag;
    card.querySelector('.product-location').textContent = '⌖ ' + product.province;
    card.querySelector('.product-name').textContent = product.name;
    card.querySelector('.rating')?.remove();
    card.querySelector('.price').textContent = money(product.price);
    card.querySelector('.old-price').textContent = money(product.oldPrice);
    card.querySelector('.add').addEventListener('click', () => addCart(product.id));
    const heart = card.querySelector('.heart');
    const favorite = getFavorites().includes(product.id);
    heart.classList.toggle('liked', favorite);
    heart.textContent = favorite ? '♥' : '♡';
    heart.setAttribute('aria-pressed', String(favorite));
    heart.addEventListener('click', event => {
      const saved = toggleFavorite(product.id);
      const button = event.currentTarget;
      button.classList.toggle('liked', saved);
      button.textContent = saved ? '♥' : '♡';
      button.setAttribute('aria-pressed', String(saved));
      const toast = document.querySelector('#toast');
      if (toast) { toast.textContent = saved ? 'Đã thêm vào yêu thích' : 'Đã xóa khỏi yêu thích'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); }
    });
    target.append(card);
  });
}
