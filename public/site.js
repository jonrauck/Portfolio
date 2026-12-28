document.addEventListener('DOMContentLoaded', () => {
    // Phone menu
    const menuButton = document.getElementById('mobile-menu-button');
    const menu = document.getElementById('mobile-menu');
    if (menuButton && menu) {
        const setMenu = (open) => {
            menu.classList.toggle('hidden', !open);
            menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
        };
        menuButton.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
        menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !menuButton.contains(e.target)) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                setMenu(false);
                menuButton.focus();
            }
        });
    }

    // Tabs: each button's value matches the value of the panel it shows
    function initTabs(buttonAttr, panelAttr) {
        const buttons = Array.from(document.querySelectorAll(`[${buttonAttr}]`));
        const panels = Array.from(document.querySelectorAll(`[${panelAttr}]`));
        if (!buttons.length || !panels.length) return;

        const show = (target) => {
            buttons.forEach((button) => {
                const active = button.getAttribute(buttonAttr) === target;
                button.classList.toggle('active', active);
                button.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            panels.forEach((panel) => panel.classList.toggle('active', panel.getAttribute(panelAttr) === target));
        };

        buttons.forEach((button) => button.addEventListener('click', () => show(button.getAttribute(buttonAttr))));
        const first = buttons.find((button) => button.classList.contains('active')) || buttons[0];
        show(first.getAttribute(buttonAttr));
    }

    initTabs('data-vendor-map-target', 'data-vendor-map-panel');
    initTabs('data-controls-target', 'data-controls-panel');
    initTabs('data-fit-target', 'data-fit-panel');
    initTabs('data-workflow-target', 'data-workflow-panel');
    initTabs('data-tool-target', 'data-tool-panel');

    // Line that points from the selected strength card to its details
    const fitRow = document.querySelector('.fit-card-row');
    const fitConnector = document.querySelector('.fit-connector');
    if (fitRow && fitConnector) {
        const place = () => {
            const active = fitRow.querySelector('.fit-trigger.active');
            if (!active) return;
            const card = active.getBoundingClientRect();
            fitConnector.style.setProperty('--connector-left', `${card.left - fitRow.getBoundingClientRect().left + card.width / 2}px`);
        };
        fitRow.addEventListener('click', place);
        window.addEventListener('resize', place);
        window.addEventListener('load', place);
        place();
    }

    // Experience roles and vendor system screenshots
    document.querySelectorAll('[data-carousel-root]').forEach((root) => {
        const slides = Array.from(root.querySelectorAll('[data-carousel-slide]'));
        const dots = Array.from(root.querySelectorAll('[data-carousel-dot]'));
        const layout = root.closest('[data-media-layout-root]');
        let current = 0;
        const show = (index) => {
            current = (index + slides.length) % slides.length;
            index = current;
            if (layout) {
                layout.classList.remove('media-wide', 'media-tall', 'media-split');
                layout.classList.add(`media-${layout.dataset.layoutLock || slides[index].dataset.mediaLayout || 'wide'}`);
            }
            slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
                dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
            });
        };
        dots.forEach((dot, index) => dot.addEventListener('click', () => show(index)));
        root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => show(current - 1));
        root.querySelector('[data-carousel-next]')?.addEventListener('click', () => show(current + 1));
        show(Math.max(0, slides.findIndex((slide) => slide.classList.contains('active'))));
    });

    // Project view: dashboard, then all projects, then one project
    const drill = document.querySelector('[data-drill]');
    if (drill) {
        const views = drill.querySelectorAll('[data-drill-view]');
        const feet = drill.querySelectorAll('[data-drill-foot]');
        const path = drill.querySelectorAll('.drill-path button');
        const go = (level) => {
            views.forEach((view, i) => view.classList.toggle('active', i === level));
            feet.forEach((foot, i) => foot.classList.toggle('active', i === level));
            path.forEach((step, i) => (i === level ? step.setAttribute('aria-current', 'step') : step.removeAttribute('aria-current')));
            drill.querySelector('.drill-stage').scrollLeft = 0;
        };
        drill.classList.add('drill-ready');
        drill.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
        drill.querySelectorAll('[data-drill-to]').forEach((button) => button.addEventListener('click', () => {
            const level = Number(button.dataset.drillTo);
            go(level);
            // The clicked button may now be hidden, so keep keyboard users in place
            path[level].focus({ preventScroll: true });
        }));
        go(0);
    }

    // Larger view for screenshots and photos
    const images = document.querySelectorAll('.case-body img, .workflow-panel img, img.zoomable');
    if (!images.length) return;

    const box = document.createElement('dialog');
    box.className = 'image-dialog';
    box.setAttribute('aria-label', 'Larger image');
    box.innerHTML = '<button type="button" aria-label="Close image">&#x2715;</button><img alt=""><p></p>';
    document.body.appendChild(box);
    const boxImage = box.querySelector('img');
    const boxCaption = box.querySelector('p');
    box.querySelector('button').addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });

    const enlarge = (img) => {
        boxImage.src = img.dataset.full || img.currentSrc || img.src;
        boxImage.alt = img.alt;
        boxCaption.textContent = img.dataset.caption || img.closest('figure')?.querySelector('figcaption')?.textContent.trim() || img.alt;
        box.showModal();
    };
    document.querySelector('[data-drill-enlarge]')?.addEventListener('click', () => enlarge(document.querySelector('.drill-view.active img')));

    images.forEach((img) => {
        const open = () => enlarge(img);
        img.classList.add('zoomable');
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', `Enlarge image: ${img.alt}`);
        img.addEventListener('click', open);
        img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
    });
});
