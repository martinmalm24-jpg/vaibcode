document.addEventListener('DOMContentLoaded', async () => {
    const deckContainer = document.getElementById('deckContainer');
    const slideNumber = document.getElementById('slideNumber');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const loading = document.getElementById('loading');

    const data = JSON.parse(sessionStorage.getItem('currentDeckData'));

    if (!data) {
        window.location.href = '/';
        return;
    }

    let currentSlide = 0;
    let slidesData = [];

    try {
        const response = await fetch('/generate-pitchdeck', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        slidesData = result.slides;

        renderSlides(slidesData);
        loading.classList.add('fade-out');
    } catch (err) {
        console.error('Viga decki laadimisel:', err);
        alert('Pitch decki laadimine ebaõnnestus.');
        window.close();
    }

    function renderSlides(slides) {
        deckContainer.innerHTML = '';
        slides.forEach((slide, index) => {
            const slideEl = document.createElement('div');
            slideEl.className = `slide ${index === 0 ? 'active' : ''}`;
            slideEl.innerHTML = `
                <div class="slide-sub">${escapeHtml(slide.sub)}</div>
                <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
                <p class="slide-content">${escapeHtml(slide.content)}</p>
            `;
            deckContainer.appendChild(slideEl);
        });
        updateControls();
    }

    function updateSlide() {
        const allSlides = document.querySelectorAll('.slide');
        allSlides.forEach((s, i) => {
            s.classList.toggle('active', i === currentSlide);
        });
        slideNumber.textContent = `${currentSlide + 1} / ${slidesData.length}`;
        updateControls();
    }

    function updateControls() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.textContent = currentSlide === slidesData.length - 1 ? 'Lõpeta' : 'Edasi →';
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlide();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSlide < slidesData.length - 1) {
            currentSlide++;
            updateSlide();
        } else {
            window.close();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            nextBtn.click();
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        }
    });
});
