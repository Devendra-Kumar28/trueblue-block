document.addEventListener('DOMContentLoaded', function () {
    const blocks = document.querySelectorAll('.fade-in-on-scroll');

    function check() {
        blocks.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 40) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', check);
    check();
});
