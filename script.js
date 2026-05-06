document.addEventListener('DOMContentLoaded', () => {
    

    // ==============================================
    // HAMBURGER MENU LOGIC
    // ==============================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
 // ==============================================
    // 1. NAVBAR HIGHLIGHT LOGIC
    // ==============================================
    // Get the exact file name (e.g., 'history.html'). Default to 'index.html' if on root.
    const path = window.location.pathname;
    const currentFile = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        // 1. Purge any hardcoded active classes left in the HTML
        link.classList.remove('active');

        // 2. Only highlight if it is an exact, 1-to-1 match
        if (link.getAttribute('href') === currentFile) {
            link.classList.add('active');
        }
    });

    // ==============================================
    // 2. LEGAL PAGE SCROLL SPY
    // ==============================================
    const legalSection = document.querySelector('.legal-section');
    
    // Only run this code if we are actually on the Legal Page
   if (legalSection) {
        const sections = document.querySelectorAll('.legal-block');
        const navLi = document.querySelectorAll('.legal-nav a');
        const scrollContainer = document.querySelector('.legal-content'); // Tracks the internal box

        if (scrollContainer) {
            scrollContainer.addEventListener('scroll', () => {
                let current = '';

                sections.forEach(section => {
                    // Calculates position relative to the scroll box, not the window
                    const sectionTop = section.offsetTop - scrollContainer.offsetTop;
                    
                    if (scrollContainer.scrollTop >= (sectionTop - 50)) {
                        current = section.getAttribute('id');
                    }
                });

                navLi.forEach(a => {
                    a.classList.remove('active');
                    if (a.getAttribute('href').includes(current)) {
                        a.classList.add('active');
                    }
                });
            });
        }
    }

    // ==============================================
    // 3. HISTORY PAGE FILTER LOGIC (DYNAMIC FIX)
    // ==============================================
    const filterButtons = document.querySelectorAll('.filter');

    // Only run if we are on the history page
    if (filterButtons.length > 0) {
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                
                // 1. Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // 2. Add active class to clicked button
                button.classList.add('active');

                // 3. Get the filter value (e.g., "war" or "all")
                const filterValue = button.getAttribute('data-filter');

                // 4. CRITICAL FIX: Query the cards INSIDE the click event.
                // Firebase injects these dynamically, so we must grab the fresh list every time you click.
                const liveArchiveCards = document.querySelectorAll('.archive-card');

                // 5. Loop through the live cards and show/hide
                liveArchiveCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');

                    if (filterValue === 'all' || filterValue === cardCategory) {
                        card.style.display = 'flex'; // Show it
                        card.style.opacity = '0';
                        setTimeout(() => card.style.opacity = '1', 50);
                    } else {
                        card.style.display = 'none'; // Hide it
                    }
                });
            });
        });
    }


    
});

