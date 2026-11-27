document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for sidebar navigation
    const navLinks = document.querySelectorAll('.sop-nav-list a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Highlight active section on scroll
    window.addEventListener('scroll', () => {
        let scrollPosition = window.scrollY;

        document.querySelectorAll('.sop-card').forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Print button handler
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // Interactive Checklist Modal handler
    const modal = document.getElementById('checklistModal');
    const toggleChecklistBtn = document.getElementById('toggleChecklistBtn');
    const closeModal = document.getElementById('closeModal');
    const resetChecklistBtn = document.getElementById('resetChecklist');
    const checkboxes = document.querySelectorAll('.checklist-group input[type="checkbox"]');
    const progressText = document.getElementById('progressText');

    function updateProgress() {
        const total = checkboxes.length;
        const checked = document.querySelectorAll('.checklist-group input[type="checkbox"]:checked').length;
        progressText.textContent = `Completed: ${checked} / ${total}`;

        if (checked === total) {
            progressText.textContent = `🎉 All Tasks Completed! Compliance 100%`;
            progressText.style.color = '#2E7D32';
        } else {
            progressText.style.color = 'var(--primary)';
        }
    }

    if (toggleChecklistBtn && modal) {
        toggleChecklistBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateProgress);
    });

    if (resetChecklistBtn) {
        resetChecklistBtn.addEventListener('click', () => {
            checkboxes.forEach(cb => cb.checked = false);
            updateProgress();
        });
    }

    updateProgress();
});
