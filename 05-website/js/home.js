'use strict';
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('#experience-grid .experience-card');
const search = document.querySelector('#experience-search');
let activeCategory = 'all';
function filterExperiences() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
        const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
        const matchesSearch = card.dataset.search.toLowerCase().includes(query);
        card.hidden = !(matchesCategory && matchesSearch);
        if (!card.hidden) visible++;
    });
    document.querySelector('#filter-count').textContent = `${visible} ${visible === 1 ? 'experience' : 'experiences'}`;
    document.querySelector('#empty-state').hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
    activeCategory = button.dataset.filter;
    filters.forEach(filter => {
        filter.classList.toggle('active', filter === button);
        filter.setAttribute('aria-pressed', String(filter === button));
    });
    filterExperiences();
}));
search.addEventListener('input', filterExperiences);
