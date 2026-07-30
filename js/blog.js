
    document.addEventListener('DOMContentLoaded', () => {
        const filterButtons = document.querySelectorAll('.blog-filter-btn');
        const cards = document.querySelectorAll('.blog-card');

        filterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;

                filterButtons.forEach((item) => {
                    item.classList.remove('active', 'bg-primary', 'text-white');
                    item.classList.add('bg-surface-container', 'hover:bg-surface-container-low');
                });

                button.classList.add('active', 'bg-primary', 'text-white');
                button.classList.remove('bg-surface-container', 'hover:bg-surface-container-low');

                cards.forEach((card) => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });

        const modal = document.getElementById('articleModal');
        const modalClose = document.getElementById('modalClose');
        const modalTitle = document.getElementById('modalTitle');
        const modalCategory = document.getElementById('modalCategory');
        const modalContent = document.getElementById('modalContent');

        const openModal = (button) => {
            const articleId = button.dataset.openArticle;
            const template = document.getElementById(`article-template-${articleId}`);

            if (!template) {
                return;
            }

            modalTitle.textContent = button.dataset.title || '';
            modalCategory.textContent = button.dataset.category || '';
            modalContent.innerHTML = template.innerHTML;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
            modalContent.innerHTML = '';
        };

        document.querySelectorAll('.open-article').forEach((button) => {
            button.addEventListener('click', () => openModal(button));
        });

        modalClose.addEventListener('click', closeModal);

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    });
