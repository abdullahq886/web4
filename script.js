const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

// Handle Hamburger Toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileNav.classList.toggle('open');
    
    // Prevent scrolling when menu is open
    if (mobileNav.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Close menu when link is clicked
document.querySelectorAll('.mobile-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileNav.classList.remove('open');
        document.body.style.overflow = 'auto';
    });
});

// Smooth Parallax for Glow Background
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    document.querySelector('.g1').style.transform = `translate(${x * 30}px, ${y * 30}px)`;
    document.querySelector('.g2').style.transform = `translate(-${x * 50}px, -${y * 50}px)`;
});



const counter = document.getElementById("counter");

let value = 18249279369;

setInterval(() => {

    value += Math.floor(Math.random() * 8) + 1;

    counter.innerText = value.toLocaleString();

}, 70);


const monthDisplay = document.getElementById('monthDisplay');
const daysGrid = document.getElementById('daysGrid');
const prevBtn = document.getElementById('prevMonth');
const nextBtn = document.getElementById('nextMonth');
const timeView = document.getElementById('time-view');
const widgetContainer = document.getElementById('widget-container');

let currentDate = new Date(); // Start at today

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthDisplay.innerText = `${new Intl.DateTimeFormat('en-US', { month: 'long' }).format(currentDate)} ${year}`;
    daysGrid.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    // Adjust for Monday start (standard in image)
    let startOffset = firstDay === 0 ? 6 : firstDay - 1;

    // Empty cells
    for (let i = 0; i < startOffset; i++) {
        daysGrid.innerHTML += `<div class="date-btn"></div>`;
    }

    // Days
    const today = new Date();
    for (let day = 1; day <= totalDays; day++) {
        const dateObj = new Date(year, month, day);
        const isPast = dateObj < today.setHours(0,0,0,0);
        const activeClass = !isPast ? 'active' : '';
        
        const btn = document.createElement('button');
        btn.className = `date-btn ${activeClass}`;
        btn.innerText = day;
        
        if (!isPast) {
            btn.addEventListener('click', () => selectDate(day, btn));
        }
        daysGrid.appendChild(btn);
    }
}

function selectDate(day, element) {
    document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('selected'));
    element.classList.add('selected');
    
    // Show Time Slots
    document.getElementById('activeDateTitle').innerText = `${new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}`;
    timeView.classList.add('visible');
    widgetContainer.classList.add('collapsed');
}

// Navigation
prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

document.getElementById('backToCalendar').addEventListener('click', () => {
    timeView.classList.remove('visible');
    widgetContainer.classList.remove('collapsed');
});

// Time Slot Logic
document.querySelectorAll('.slot').forEach(slot => {
    slot.addEventListener('click', function() {
        document.querySelectorAll('.slot').forEach(s => s.classList.remove('selected'));
        this.classList.add('selected');
        document.getElementById('confirmSelection').style.display = 'block';
    });
});

// Initial Load
renderCalendar();



document.addEventListener('DOMContentLoaded', () => {
    // 1. Brand Rotation Logic
    // We stop the brand icons from rotating upside down by counter-rotating them
    const brandIcons = document.querySelectorAll('.brand-icon');
    const orbit = document.querySelector('.orbiting-brands');
    
    // 2. Simple Counter Animation for stats
    const stats = [
        { el: document.querySelector('.mini-stat-box:nth-child(1) h4'), target: 93, suffix: '% ★' },
        { el: document.querySelector('.mini-stat-box:nth-child(2) h4'), target: 3000, suffix: '% ↗', prefix: '+' }
    ];

    const animateStats = () => {
        stats.forEach(stat => {
            let current = 0;
            const increment = stat.target / 100;
            const update = () => {
                if (current < stat.target) {
                    current += increment;
                    stat.el.innerHTML = `${stat.prefix || ''}${Math.ceil(current)}${stat.suffix}`;
                    setTimeout(update, 20);
                } else {
                    stat.el.innerHTML = `${stat.prefix || ''}${stat.target}${stat.suffix}`;
                }
            };
            update();
        });
    };

    // Trigger animation when visible
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            animateStats();
            observer.disconnect();
        }
    }, { threshold: 0.5 });

    observer.observe(document.querySelector('.mini-stats-row'));
});


document.addEventListener('DOMContentLoaded', () => {
    // Add an Intersection Observer to animate progress bars when scrolled into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target.querySelector('.progress-fill');
                if (bar) {
                    const targetWidth = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-out';
                        bar.style.width = targetWidth;
                    }, 100);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.problem-card').forEach(card => observer.observe(card));
});



document.addEventListener('DOMContentLoaded', () => {
    // Subtle hover effect logic for icon boxes
    const iconBoxes = document.querySelectorAll('.icon-box');
    
    iconBoxes.forEach(box => {
        box.addEventListener('mouseenter', () => {
            box.style.boxShadow = '0 0 20px rgba(255,255,255,0.05)';
        });
        box.addEventListener('mouseleave', () => {
            box.style.boxShadow = 'none';
        });
    });

    // Optional: Reveal animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const section = document.querySelector('.infra-card');
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease-out';
    
    observer.observe(section);
});


document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatWindow = document.getElementById('chatWindow');

    const sendMessage = () => {
        const text = chatInput.value.trim();
        if (text !== "") {
            // Create user message bubble
            const newMsg = document.createElement('div');
            newMsg.className = 'msg user';
            newMsg.textContent = text;
            chatWindow.appendChild(newMsg);
            
            // Clear input
            chatInput.value = "";
            
            // Auto scroll to bottom
            chatWindow.scrollTop = chatWindow.scrollHeight;

            // Simple fake reply
            setTimeout(() => {
                const reply = document.createElement('div');
                reply.className = 'msg bot';
                reply.textContent = "Processing your request...";
                chatWindow.appendChild(reply);
                chatWindow.scrollTop = chatWindow.scrollHeight;
            }, 1000);
        }
    };

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});



document.addEventListener('DOMContentLoaded', () => {
    const labels = document.querySelectorAll('.step-label');
    const path = document.getElementById('active-path');

    // Define the path 'd' attribute values for each step (semi-circle approximations)
    const pathCoordinates = {
        "1": "M 50,250 A 200,200 0 0,1 120,130",
        "2": "M 50,250 A 200,200 0 0,1 200,70",
        "3": "M 50,250 A 200,200 0 0,1 300,70",
        "4": "M 50,250 A 200,200 0 0,1 400,130",
        "5": "M 50,250 A 200,200 0 0,1 450,250"
    };

    labels.forEach(label => {
        label.addEventListener('mouseenter', () => {
            // Update active class
            labels.forEach(l => l.classList.remove('active'));
            label.classList.add('active');

            // Animate the SVG arc segment
            const step = label.getAttribute('data-step');
            path.setAttribute('d', pathCoordinates[step]);
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // Reveal cards on scroll
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "all 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
        observer.observe(card);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // 1. Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            // Optional: Close other items when one is opened
            // faqItems.forEach(otherItem => {
            //     if (otherItem !== item) otherItem.classList.remove('active');
            // });

            item.classList.toggle('active');
        });
    });

    // 2. Filter Logic (Visual Simulation)
    const pills = document.querySelectorAll('.pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            
            const filterValue = pill.getAttribute('data-filter');
            
            faqItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 3. Search Logic
    const searchInput = document.getElementById('faqSearch');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        
        faqItems.forEach(item => {
            const question = item.querySelector('.question').textContent.toLowerCase();
            if (question.includes(term)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});


document.addEventListener('mousemove', (e) => {
    const items = document.querySelectorAll('.float-item, .badge-item, .icon-bubble');
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    items.forEach(item => {
        const speed = Math.random() * 2;
        item.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});


// Automatically update the copyright year
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});