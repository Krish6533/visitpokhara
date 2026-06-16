async function loadComponents() {
    const basePath = getBasePath();

    const headerEl = document.getElementById('site-header');
    if (headerEl) {
        const res = await fetch(basePath + 'header.html');
        headerEl.innerHTML = await res.text();
        setActiveNav();
    }

    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
        const res = await fetch(basePath + 'footer.html');
        footerEl.innerHTML = await res.text();
    }
}

function getBasePath() {
    return '';
}

function setActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const map = {
        'index.html': 'nav-home',
        'destinations.html': 'nav-destinations',
        'experiences.html': 'nav-experiences',
        'travel-guide.html': 'nav-travel-guide',
        'about.html': 'nav-about',
        'contact.html': 'nav-contact',
    };
    const activeId = map[page];
    if (activeId) {
        const el = document.getElementById(activeId);
        if (el) {
            el.classList.add('font-semibold', 'text-gray-900', 'border-b-2', '!border-[#1a5c6b]');
            el.classList.remove('text-gray-600');
        }
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.classList.toggle('hidden');
}

document.addEventListener('DOMContentLoaded', loadComponents);