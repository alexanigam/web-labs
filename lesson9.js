const menuData = [
    {
        title: 'Каталог товаров',
        children: [
            {
                title: 'Мойки',
                children: [
                    {
                        title: 'Ulgran',
                        children: [
                            { title: 'Smth' },
                            { title: 'Smth' },
                        ],
                    },
                    { title: 'Vigro Mramor' },
                    {
                        title: 'Handmade',
                        children: [
                            { title: 'Smth' },
                            { title: 'Smth' },
                        ],
                    },
                    { title: 'Vigro Glass' },
                ],
            },
            {
                title: 'Фильтры',
                children: [
                    {
                        title: 'Ulgran',
                        children: [
                            { title: 'Smth' },
                            { title: 'Smth' },
                        ],
                    },
                    { title: 'Vigro Mramor' },
                ],
            },
        ],
    },
];

function createMenuHtml(items) {
    return items.map((item) => {
        const hasChildren = item.children && item.children.length > 0;

        const arrowClass = hasChildren
            ? 'menu-arrow is-open'
            : 'menu-arrow is-empty';

        const rowContent = `
            <span class="${arrowClass}" aria-hidden="true"></span>
            <span class="folder-icon" aria-hidden="true"></span>
            <span class="menu-title">${item.title}</span>
        `;

        if (!hasChildren) {
            return `
                <li class="menu-item">
                    <div class="menu-row">${rowContent}</div>
                </li>
            `;
        }

        return `
            <li class="menu-item">
                <button
                    class="menu-row"
                    type="button"
                    data-menu-toggle
                    aria-expanded="true">
                    ${rowContent}
                </button>

                <ul class="menu-children is-open">
                    ${createMenuHtml(item.children)}
                </ul>
            </li>
        `;
    }).join('');
}

const menuElement = document.querySelector('#menu');
menuElement.innerHTML = createMenuHtml(menuData);

menuElement.addEventListener('click', function (event) {
    const button = event.target.closest('[data-menu-toggle]');

    if (!button || !menuElement.contains(button)) {
        return;
    }

    const childrenList = button.nextElementSibling;

    if (!childrenList) {
        return;
    }

    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    const newState = !isExpanded;

    button.setAttribute('aria-expanded', newState);
    childrenList.classList.toggle('is-open', newState);

    const arrow = button.querySelector('.menu-arrow');
    arrow.classList.toggle('is-open', newState);
});