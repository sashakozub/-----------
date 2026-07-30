tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "surface-container-lowest": "#ffffff",
                "outline": "#75777e",
                "on-surface": "#1b1b1e",
                "on-secondary-container": "#fffbff",
                "tertiary-fixed": "#dde1ff",
                "on-surface-variant": "#44474d",
                "surface-container-low": "#f5f3f6",
                "outline-variant": "#c5c6ce",
                "on-primary-fixed": "#091b37",
                "on-tertiary-fixed-variant": "#364379",
                "secondary-container": "#e0292a",
                "inverse-primary": "#b7c7eb",
                "error-container": "#ffdad6",
                "surface-container-highest": "#e4e2e5",
                "inverse-surface": "#303033",
                "surface": "#fcf9f8",
                "surface-bright": "#fbf8fb",
                "on-primary-fixed-variant": "#374765",
                "on-tertiary": "#ffffff",
                "secondary-fixed-dim": "#ffb4ac",
                "error": "#ba1a1a",
                "on-tertiary-fixed": "#05164c",
                "surface-tint": "#4f5e7e",
                "on-primary-container": "#7484a6",
                "on-tertiary-container": "#7481bb",
                "success": "#2e7d32",
                "tertiary-container": "#05164c",
                "surface-container": "#efedf0",
                "primary-fixed-dim": "#b7c7eb",
                "on-secondary": "#ffffff",
                "background": "#fbf8fb",
                "on-primary": "#ffffff",
                "inverse-on-surface": "#f2f0f3",
                "secondary-fixed": "#ffdad6",
                "on-error-container": "#93000a",
                "primary-fixed": "#d7e2ff",
                "tertiary-fixed-dim": "#b7c4ff",
                "surface-variant": "#e4e2e5",
                "secondary": "#bb0014",
                "surface-dim": "#dbd9dc",
                "on-error": "#ffffff",
                "navy-shadow": "rgba(27, 43, 72, 0.08)",
                "primary": "#000000",
                "warning": "#ed6c02",
                "tertiary": "#000000",
                "primary-container": "#091b37",
                "on-secondary-fixed": "#410002",
                "on-secondary-fixed-variant": "#93000d",
                "surface-container-high": "#e9e7ea",
                "on-background": "#1b1b1e"
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg: "0.5rem",
                xl: "0.75rem",
                full: "9999px"
            },
            spacing: {
                lg: "48px",
                gutter: "24px",
                "container-max": "1280px",
                xs: "4px",
                sm: "12px",
                base: "8px",
                md: "24px",
                xl: "80px"
            },
            fontFamily: {
                "code-sm": ["Inter"],
                "display-lg": ["Montserrat"],
                "headline-lg-mobile": ["Montserrat"],
                "body-lg": ["Inter"],
                "headline-lg": ["Montserrat"],
                "body-md": ["Inter"],
                "label-md": ["Inter"],
                "headline-md": ["Montserrat"]
            },
            fontSize: {
                "code-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
                "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
                "headline-lg-mobile": ["24px", { lineHeight: "32px", fontWeight: "700" }],
                "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
                "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "700" }],
                "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
                "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }]
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initReviewsSlider();
    initCargoFilter();
    initRequisitesModal();
    initPaymentModal();
});

function initReviewsSlider() {
    const track = document.getElementById('reviewsTrack');
    const nextBtn = document.getElementById('nextReview');
    const prevBtn = document.getElementById('prevReview');

    if (!track || !nextBtn || !prevBtn) {
        return;
    }

    const scrollContainer = track.parentElement;

    if (!scrollContainer) {
        return;
    }

    nextBtn.addEventListener('click', () => {
        const card = track.querySelector('div');

        if (!card) {
            return;
        }

        const gap = 24;
        const cardWidth = card.offsetWidth + gap;

        scrollContainer.scrollBy({
            left: cardWidth,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        const card = track.querySelector('div');

        if (!card) {
            return;
        }

        const gap = 24;
        const cardWidth = card.offsetWidth + gap;

        scrollContainer.scrollBy({
            left: -cardWidth,
            behavior: 'smooth'
        });
    });
}

function initCargoFilter() {
    const cargoFilterButtons = document.querySelectorAll('.cargo-filter-btn');
    const cargoCards = document.querySelectorAll('.cargo-card');

    if (!cargoFilterButtons.length || !cargoCards.length) {
        return;
    }

    cargoFilterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;

            cargoFilterButtons.forEach((btn) => {
                btn.classList.remove('bg-secondary', 'text-white');
                btn.classList.add('bg-white', 'text-primary', 'border', 'border-outline-variant');
            });

            button.classList.remove('bg-white', 'text-primary', 'border', 'border-outline-variant');
            button.classList.add('bg-secondary', 'text-white');

            cargoCards.forEach((card) => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initRequisitesModal() {
    const openBtn = document.getElementById('openRequisitesModal');
    const closeBtn = document.getElementById('closeRequisitesModal');
    const modal = document.getElementById('requisitesModal');

    if (!openBtn || !closeBtn || !modal) {
        return;
    }

    openBtn.addEventListener('click', () => {
        openModal(modal);
    });

    closeBtn.addEventListener('click', () => {
        closeModal(modal);
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
}

function initPaymentModal() {
    const openButtons = document.querySelectorAll('.payment-info-btn');
    const closeBtn = document.getElementById('closePaymentModal');
    const modal = document.getElementById('paymentModal');

    if (!openButtons.length || !closeBtn || !modal) {
        return;
    }

    openButtons.forEach((button) => {
        button.addEventListener('click', () => {
            openModal(modal);
        });
    });

    closeBtn.addEventListener('click', () => {
        closeModal(modal);
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
}

function openModal(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
        return;
    }

    const openedModals = document.querySelectorAll('.fixed.flex');

    openedModals.forEach((modal) => {
        closeModal(modal);
    });
});