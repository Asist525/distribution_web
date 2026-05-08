document.addEventListener('DOMContentLoaded', () => {

    // 1. Swiper Initialization
    if (typeof Swiper !== 'undefined' && document.querySelector('.gallery')) {
        const swipers = new Swiper('.gallery', {
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            spaceBetween: 20,
            slidesPerView: 1,
            observer: true,
            observeParents: true
        });
    }

    // 3. Tab System for Floor Guide (Toggle format)
    const sections = document.querySelectorAll('.floor-section');
    const navLinks = document.querySelectorAll('.floor-link');

    if (sections.length > 0 && navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all links and sections
                navLinks.forEach(nav => nav.classList.remove('active'));
                sections.forEach(sec => sec.classList.remove('active'));
                
                // Add active class to clicked link
                link.classList.add('active');
                
                // Show corresponding section
                const targetId = link.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
            });
        });
    }

    // 4. Contact Form Validation & Submission (Connected to SQLite)
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                company: document.getElementById('company') ? document.getElementById('company').value : '',
                area: document.getElementById('area').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('http://localhost:3000/api/inquiry', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    alert('문의가 성공적으로 접수되었습니다. SQLite 데이터베이스에 저장되었습니다.');
                    form.reset();
                } else {
                    const error = await response.json();
                    alert('오류가 발생했습니다: ' + error.error);
                }
            } catch (err) {
                console.error('Error submitting form:', err);
                alert('서버와 통신 중 오류가 발생했습니다. 백엔드 서버(server.js)가 실행 중인지 확인하세요.');
            }
        });
    }
});