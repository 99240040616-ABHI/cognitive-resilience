document.addEventListener("DOMContentLoaded", () => {
    // Navigation logic
    const navLinks = document.querySelectorAll(".nav-links li");
    const sections = document.querySelectorAll(".content-section");
    const menuToggle = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");

    // Click handler for navigation
    function handleNavigation(targetId) {
        // Update active class on sections
        sections.forEach(sec => {
            if (sec.id === targetId) {
                sec.classList.add("active");
            } else {
                sec.classList.remove("active");
            }
        });

        // Update active class on nav links
        navLinks.forEach(link => {
            if (link.getAttribute("data-target") === targetId) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

        // Close sidebar on mobile after clicking
        if (window.innerWidth <= 768) {
            sidebar.classList.remove("active");
        }
    }

    // Add event listeners to nav links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            const targetId = link.getAttribute("data-target");
            handleNavigation(targetId);
            
            // Re-render chart if dashboard is opened and chart not yet rendered
            if(targetId === "dashboard-section" && !window.chartRendered) {
                renderChart();
                window.chartRendered = true;
            }
        });
    });

    // Mobile menu toggle
    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });

    // Make navigateTo available globally for inline onclick handlers (e.g. Hero button)
    window.navigateTo = handleNavigation;

    // Chart.js Configuration
    function renderChart() {
        const ctx = document.getElementById('resilienceChart');
        if (!ctx) return;
        
        const data = {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'Stress Level',
                    data: [80, 75, 60, 85, 50, 40, 45],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Resilience Score',
                    data: [40, 55, 70, 45, 80, 90, 85],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        };

        const config = {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: "'Inter', sans-serif"
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            font: {
                                family: "'Inter', sans-serif"
                            }
                        }
                    },
                    x: {
                        ticks: {
                            font: {
                                family: "'Inter', sans-serif"
                            }
                        }
                    }
                }
            }
        };

        new Chart(ctx.getContext('2d'), config);
    }

    // Quick Action Buttons Animation
    const actionBtns = document.querySelectorAll(".action-btn");
    actionBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            const icon = this.querySelector("i");
            if (icon.classList.contains("fa-play")) {
                icon.classList.remove("fa-play");
                icon.classList.add("fa-pause");
                this.style.backgroundColor = "#10b981"; // Change to green
            } else {
                icon.classList.remove("fa-pause");
                icon.classList.add("fa-play");
                this.style.backgroundColor = "var(--primary-color)"; // Revert to blue
            }
        });
    });
});
