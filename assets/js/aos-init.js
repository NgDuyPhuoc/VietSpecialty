const animationGroups = [
    { selector: '.hero-copy, .auth-story', animation: 'fade-right' },
    { selector: '.hero-image, .detail-image', animation: 'fade-left' },
    { selector: '.page-top, .section-head, .account-page-heading, .listing-toolbar, .catalog-categories', animation: 'fade-up' },
    { selector: '.product-card .product-img', animation: 'fade' },
    { selector: '.category-card, .product-card, .province-card, .region-card, .journey-card, .trust, .store-card, .cart-item, .order-card', animation: 'fade-up', stagger: true },
    { selector: '.filter-panel, .detail-copy, .detail-related, .cart-list, .auth-card, .store-directory, .province-explorer, .province-list-section, .checkout-grid, .account-profile-card, .account-orders-card', animation: 'fade-up' }
];

const allAnimatedSelectors = animationGroups.map(group => group.selector).join(',');
const staggerSelector = '.category-card, .product-card, .province-card, .region-card, .journey-card, .trust, .store-card, .cart-item, .order-card';

export function initAosAnimations() {
    const root = document.documentElement;
    if (document.body.classList.contains('admin-page')) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        root.classList.add('aos-motion-reduced');
        return;
    }

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            target.classList.add('aos-visible');
            observer.unobserve(target);
        });
    });

    root.classList.add('aos-local');

    const decorate = scope => {
        const elements = [];
        if (scope instanceof Element && scope.matches(allAnimatedSelectors)) elements.push(scope);
        elements.push(...(scope.querySelectorAll?.(allAnimatedSelectors) || []));

        // Never hide content already painted in the initial viewport.
        const belowFold = elements.filter(element =>
            !element.hasAttribute('data-aos') && element.getBoundingClientRect().top >= window.innerHeight
        );
        belowFold.forEach(element => {
            const group = animationGroups.find(item => element.matches(item.selector));
            if (!group || element.hasAttribute('data-aos')) return;

            element.setAttribute('data-aos', group.animation);
            if (group.stagger && element.matches(staggerSelector)) {
                const siblings = [...element.parentElement.children].filter(item => item.matches(staggerSelector));
                const index = siblings.indexOf(element);
                const delayIndex = element.matches('.category-card')
                    ? Math.min(index, 5)
                    : index % 4;
                const delay = Math.max(0, delayIndex) * 40;
                element.style.setProperty('--reveal-delay', `${delay}ms`);
            }

            observer.observe(element);
        });
    };

    decorate(document);

    const content = document.querySelector('main');
    if (!content) return;

    const mutations = new MutationObserver(records => {
        records.flatMap(record => [...record.addedNodes])
            .filter(node => node instanceof Element)
            .forEach(decorate);
    });
    mutations.observe(content, { childList: true, subtree: true });
}
