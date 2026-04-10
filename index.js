const revealItems = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.16 });

    revealItems.forEach((item) => observer.observe(item));

    const spotlight = document.querySelector('.spotlight');
    window.addEventListener('pointermove', (event) => {
      const x = event.clientX - 140;
      const y = event.clientY - 140;
      spotlight.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    document.getElementById('year').textContent = new Date().getFullYear();