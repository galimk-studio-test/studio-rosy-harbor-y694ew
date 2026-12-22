import './styles.css';

const panels = Object.fromEntries(
    [...document.querySelectorAll('[data-state]')].map((panel) => [panel.dataset.state, panel]),
);

function showState(state) {
    for (const [name, panel] of Object.entries(panels)) {
        panel.classList.toggle('is-visible', name === state);
    }
}

function syncThemeColor() {
    const heading = document.querySelector('#heading');
    if (heading) {
        heading.style.color = getComputedStyle(document.documentElement)
            .getPropertyValue('--brand-blue')
            .trim();
    }
}

function initThemeSwitching() {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
    colorScheme.addEventListener?.('change', syncThemeColor);
    const themeObserver = new MutationObserver(syncThemeColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    syncThemeColor();
}

function initFdc3() {
    if (typeof window.fdc3 === 'undefined') return;

    // This heading-only widget has no instrument or other entity to apply or broadcast.
    try {
        window.fdc3.addContextListener('fdc3.instrument', (context) => {
            try {
                void context;
            } catch {
                // Ignore malformed or irrelevant interop context.
            }
        });
    } catch {
        // The widget remains usable without FDC3.
    }
}

showState('data');
initThemeSwitching();
initFdc3();
