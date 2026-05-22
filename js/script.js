/* =====================================================
   ΝΑΟΣ ΤΟΥ ΠΟΣΕΙΔΩΝΑ - ΣΟΥΝΙΟ
   JavaScript για διαδραστικότητα
   ===================================================== */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {

        // === Navbar scroll effect ===
        const navbar = document.querySelector('.navbar-custom');
        if (navbar) {
            const onScroll = () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }

        // === Mobile navbar - close on link click ===
        const navLinks = document.querySelectorAll('.navbar-custom .nav-link');
        const navCollapse = document.getElementById('navbarMain');
        if (navCollapse && window.bootstrap) {
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (navCollapse.classList.contains('show')) {
                        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                        if (bsCollapse) bsCollapse.hide();
                    }
                });
            });
        }

        // === Gallery filtering ===
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = '';
                        requestAnimationFrame(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        });
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.9)';
                        setTimeout(() => { item.style.display = 'none'; }, 300);
                    }
                });
            });
        });

        // === Image Modal ===
        const imageModal = document.getElementById('imageModal');
        if (imageModal) {
            imageModal.addEventListener('show.bs.modal', function (event) {
                const trigger = event.relatedTarget;
                if (!trigger) return;
                const imgSrc = trigger.getAttribute('data-img');
                const caption = trigger.getAttribute('data-caption');
                const modalImg = imageModal.querySelector('#modalImage');
                const modalCap = imageModal.querySelector('#modalCaption');
                if (modalImg) modalImg.src = imgSrc;
                if (modalCap) modalCap.textContent = caption || '';
            });
        }

        // === Scroll reveal: only animate items BELOW the initial viewport ===
        // Items above the fold are always visible (no pre-hide), avoiding any
        // chance of permanently invisible content if the observer never fires.
        if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const candidates = document.querySelectorAll(
                '.card-classic, .spec-card, .info-card, .viewpoint-card, ' +
                '.timeline-item, .stat-item, .gallery-item, .video-card, .image-frame'
            );

            const viewportHeight = window.innerHeight;
            const toAnimate = [];

            candidates.forEach(el => {
                const rect = el.getBoundingClientRect();
                // Only pre-hide items that are below the initial viewport
                if (rect.top > viewportHeight) {
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(20px)';
                    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
                    toAnimate.push(el);
                }
            });

            if (toAnimate.length > 0) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });

                toAnimate.forEach(el => observer.observe(el));

                // Safety fallback: after 5s, reveal anything still hidden
                setTimeout(() => {
                    toAnimate.forEach(el => {
                        if (el.style.opacity === '0') {
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }
                    });
                }, 5000);
            }
        }

        // === Smooth scroll for anchor links ===
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#' || href.length <= 1) return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offset = 80;
                    const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: targetPos, behavior: 'smooth' });
                }
            });
        });

    });
})();
