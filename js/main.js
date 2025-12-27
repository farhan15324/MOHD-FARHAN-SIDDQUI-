document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation & Humburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.mobile-menu a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // --- Dynamic Project Rendering ---
    const projectsGrid = document.querySelector('.projects-grid');

    function renderProjects() {
        if (!projectsGrid) return;

        projectsGrid.innerHTML = projects.map(project => {
            let previewContent = '';

            if (project.type === 'iframe') {
                previewContent = `<iframe src="${project.src}" class="preview-iframe" scrolling="no" tabindex="-1"></iframe>`;
            } else if (project.type === 'html') {
                previewContent = `<div class="preview-mockup">${project.previewHTML}</div>`;
            } else {
                previewContent = `<img src="${project.image}" alt="${project.title}" loading="lazy">`;
            }

            return `
            <div class="project-card" onclick="openModal(${project.id})">
                <div class="card-image-wrapper">
                    <div class="preview-container">
                        ${previewContent}
                    </div>
                    <div class="card-overlay">
                        <span class="view-text">View Project</span>
                    </div>
                </div>
                <div class="card-info">
                    <h3>${project.title}</h3>
                    <div class="tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `}).join('');
    }

    renderProjects();

    // --- Modal Logic ---
    const modalOverlay = document.getElementById('project-modal');
    const modalBody = document.querySelector('.modal-body');
    const closeModalBtn = document.querySelector('.close-modal');

    window.openModal = function (id) {
        const project = projects.find(p => p.id === id);
        if (!project) return;

        // Populate Modal Content
        let modalPreview = '';
        if (project.type === 'iframe') {
            // For modal, we want the iframe to be interactive or at least scrollable, but maybe static for consistent "preview" feel
            // Actually for "This Portfolio", loading itself inside might be weird but cool.
            modalPreview = `<iframe src="${project.src}" class="modal-iframe"></iframe>`;
        } else if (project.type === 'html') {
            modalPreview = `<div class="modal-mockup">${project.previewHTML}</div>`;
        } else {
            modalPreview = `<img src="${project.image}" alt="${project.title}" class="modal-hero-img">`;
        }

        modalBody.innerHTML = `
            <div class="modal-header">
                ${modalPreview}
            </div>
            <div class="modal-content-text">
                <h2>${project.title}</h2>
                <div class="modal-tags">
                    ${project.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('')}
                </div>
                <p class="project-description">${project.description}</p>
                
                <div class="features-list">
                    <h4>Key Features:</h4>
                    <ul>
                        ${project.features.map(feature => `<li><i class="fa-solid fa-check accent"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>


            </div>
        `;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    };

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeModalBtn.addEventListener('click', closeModal);

    // Close on outside click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Interaction Observer for Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Elements to animate
    document.querySelectorAll('.fade-in, .section-title, .project-card, .service-card, .about-text').forEach(el => {
        el.classList.add('hidden-el'); // Add base class for hidden state
        observer.observe(el);
    });
});
