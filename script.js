const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const dynamicLines = [
  "agents that pause, recover, and resume safely",
  "document pipelines that explain every extracted field",
  "retrieval systems measured beyond a confident answer",
  "tool calls bounded by contracts and human judgment",
  "telemetry that turns uncertain behavior into evidence",
];

const dynamicLine = document.querySelector("#dynamic-line");
let dynamicIndex = 0;

if (dynamicLine && !reducedMotion) {
  window.setInterval(() => {
    dynamicLine.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(-6px)", offset: 0.45 },
        { opacity: 0, transform: "translateY(6px)", offset: 0.55 },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 560, easing: "ease" }
    );
    dynamicIndex = (dynamicIndex + 1) % dynamicLines.length;
    window.setTimeout(() => {
      dynamicLine.textContent = dynamicLines[dynamicIndex];
    }, 280);
  }, 3600);
}

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const node = entry.target;
      const target = Number(node.dataset.count);
      const suffix = node.dataset.suffix || "";
      const hasDecimal = String(target).includes(".");
      const duration = reducedMotion ? 1 : 1200;
      const start = performance.now();

      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        node.textContent = `${hasDecimal ? current.toFixed(2) : Math.round(current).toLocaleString()}${suffix}`;
        if (progress < 1) requestAnimationFrame(update);
      };

      requestAnimationFrame(update);
      countObserver.unobserve(node);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll("[data-count]").forEach((element) => countObserver.observe(element));

const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));

    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");

if (hero && heroImage && !reducedMotion) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroImage.style.transform = `scale(1.045) translate(${x * -8}px, ${y * -6}px)`;
  });

  hero.addEventListener("pointerleave", () => {
    heroImage.style.transform = "";
  });
}

const canvas = document.querySelector("#network-field");
const context = canvas?.getContext("2d");

if (canvas && context && !reducedMotion) {
  const particles = [];
  const pointer = { x: -1000, y: -1000 };
  let width = 0;
  let height = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles.length = 0;

    const count = Math.min(54, Math.floor(width / 28));
    for (let index = 0; index < count; index += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        radius: Math.random() * 1.2 + 0.4,
      });
    }
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < -10) particle.x = width + 10;
      if (particle.x > width + 10) particle.x = -10;
      if (particle.y < -10) particle.y = height + 10;
      if (particle.y > height + 10) particle.y = -10;

      context.beginPath();
      context.fillStyle = "rgba(110, 231, 173, 0.28)";
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();

      particles.slice(index + 1).forEach((neighbor) => {
        const dx = particle.x - neighbor.x;
        const dy = particle.y - neighbor.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 120) {
          context.beginPath();
          context.strokeStyle = `rgba(79, 215, 229, ${0.075 * (1 - distance / 120)})`;
          context.lineWidth = 1;
          context.moveTo(particle.x, particle.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.stroke();
        }
      });

      const pointerDistance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
      if (pointerDistance < 140) {
        context.beginPath();
        context.strokeStyle = `rgba(245, 185, 95, ${0.16 * (1 - pointerDistance / 140)})`;
        context.moveTo(particle.x, particle.y);
        context.lineTo(pointer.x, pointer.y);
        context.stroke();
      }
    });

    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  window.addEventListener("pointerleave", () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });

  resize();
  draw();
}
