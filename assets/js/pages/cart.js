import { products } from "../../../data/products.js";
import { money } from "../catalog.js";
import { getCart, updateCartCount } from "../cart.js";
import { getCurrentUser } from "../auth.js";

const main = document.querySelector('#page-content');

main.append(
    document.querySelector('#page-template').content.cloneNode(true)
);

const renderCart = () => {
    const root = document.querySelector('#cart-items');

    const items = getCart()
        .map(x => ({
            ...x,
            p: products.find(p => p.id === x.id)
        }))
        .filter(x => x.p);

    root.replaceChildren();

    let subtotal = 0;

    items.forEach(x => {
        subtotal += x.p.price * x.qty;

        const row = document.createElement('div');
        row.className = 'cart-item';

        row.innerHTML = `
                <a class="cart-product-image" aria-label="Xem chi tiết sản phẩm">
                    <img>
                </a>
                <div>
                    <h3><a class="cart-product-title"></a></h3>
                    <small></small>

                    <div class="qty">
                        <button data-d="-1">−</button>
                        <b></b>
                        <button data-d="1">＋</button>
                    </div>
                </div>

                <div>
                    <b class="line-price"></b>
                    <br>
                    <button class="remove">Xóa</button>
                </div>
            `;

        const detailUrl = 'product-detail.html?id=' + encodeURIComponent(x.p.id);
        const imageLink = row.querySelector('.cart-product-image');
        imageLink.href = detailUrl;
        const image = imageLink.querySelector('img');
        image.src = x.p.image;
        image.alt = x.p.name;
        image.loading = 'lazy';
        image.decoding = 'async';
        const titleLink = row.querySelector('.cart-product-title');
        titleLink.href = detailUrl;
        titleLink.textContent = x.p.name;
        row.querySelector('small').textContent = x.p.province;

        row.querySelector('.qty b').textContent = x.qty;

        row.querySelector('.line-price').textContent =
            money(x.p.price * x.qty);

        row.querySelectorAll('[data-d]').forEach(b => {
            b.onclick = () => {
                let c = getCart();

                let i = c.find(i => i.id === x.id);

                i.qty += Number(b.dataset.d);

                if (i.qty < 1) {
                    c = c.filter(i => i.id !== x.id);
                }

                localStorage.setItem('vs-cart', JSON.stringify(c));

                renderCart();
                updateCartCount();
            };
        });

        row.querySelector('.remove').onclick = () => {
            localStorage.setItem(
                'vs-cart',
                JSON.stringify(
                    getCart().filter(i => i.id !== x.id)
                )
            );

            renderCart();
            updateCartCount();
        };

        root.append(row);
    });

    const shipping =
        subtotal === 0 || subtotal >= 500000
            ? 0
            : 30000;

    document.querySelector('#subtotal').textContent =
        money(subtotal);

    document.querySelector('#shipping').textContent =
        shipping ? money(shipping) : 'Miễn phí';

    document.querySelector('#total').textContent =
        money(subtotal + shipping);

    document.querySelector('#checkout').disabled = !items.length;

    if (!items.length) {
        root.innerHTML = `
                <div class="empty">
                    <div>🧺</div>
                    <b>Giỏ hàng đang trống</b>
                    <p>Chọn vài món đặc sản bạn yêu thích nhé.</p>
                    <a class="btn" href="products.html">
                        Khám phá sản phẩm
                    </a>
                </div>
            `;
    }
};

renderCart();

document.querySelector('#checkout').onclick = () => {
    const user = getCurrentUser();
    if (!user) {
        location.assign('login.html?role=customer&next=' + encodeURIComponent('checkout.html'));
        return;
    }
    if (user.role !== 'customer') {
        location.assign('index.html?access=customer-required');
        return;
    }
    location.assign('checkout.html');
};
