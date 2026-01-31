const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let current = 0;

    const speed = 80; // lower = faster

    const updateCounter = () => {
        const increment = target / speed;

        if (current < target) {
            current += increment;
            counter.innerText = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});
