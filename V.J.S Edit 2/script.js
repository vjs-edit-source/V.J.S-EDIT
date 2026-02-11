// script.js

document.addEventListener('DOMContentLoaded', () => {
    const portfolioGrid = document.getElementById('portfolioGrid');
    const categoryFilters = document.getElementById('categoryFilters');

    // Render Filters
    if (categoryFilters) {
        categories.forEach(category => {
            const btn = document.createElement('button');
            btn.classList.add('filter-btn');
            if (category === 'All') btn.classList.add('active');
            btn.innerText = category;
            btn.addEventListener('click', () => filterDesigns(category, btn));
            categoryFilters.appendChild(btn);
        });
    }

    // Check for local storage data override (from Admin panel)
    const storedDesigns = localStorage.getItem('vjs_designs');
    const activeDesigns = storedDesigns ? JSON.parse(storedDesigns) : designs;

    // Render Items
    function renderDesigns(items) {
        if (!portfolioGrid) return;
        portfolioGrid.innerHTML = '';
        items.forEach(design => {
            const item = document.createElement('div');
            item.classList.add('portfolio-item');

            item.innerHTML = `
                <img src="${design.image}" alt="${design.title}" class="portfolio-img">
                <div class="portfolio-info">
                    <h3>${design.title}</h3>
                    <p>${design.category}</p>
                </div>
            `;
            portfolioGrid.appendChild(item);
        });
    }

    // Filter Logic
    function filterDesigns(category, btnClicked) {
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btnClicked.classList.add('active');

        if (category === 'All') {
            renderDesigns(activeDesigns);
        } else {
            const filtered = activeDesigns.filter(d => d.category === category);
            renderDesigns(filtered);
        }
    }

    // Initial Render
    if (portfolioGrid) {
        renderDesigns(activeDesigns);
    }

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and times (X)
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
});
