document.addEventListener("DOMContentLoaded", () => {
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];

  // Year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Drawer
  (() => {
    const toggle = $(".nav-toggle");
    const drawer = $(".drawer");
    const close = $(".drawer-close");
    const links = $$(".drawer-links a");
    if (!toggle || !drawer) return;

    const open = () => {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
    };
    const shut = () => {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => (drawer.classList.contains("open") ? shut() : open()));
    close?.addEventListener("click", shut);
    links.forEach(a => a.addEventListener("click", shut));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) shut();
    });
  })();

  // Smooth anchor offset
  (() => {
    const header = $("#topbar");
    const offset = () => (header?.offsetHeight || 0) + 10;

    $$('a[href^="#"]').forEach(a => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;

        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - offset();
        window.scrollTo({ top: y, behavior: "smooth" });
        history.pushState(null, "", id);
      });
    });
  })();

  // Reveal on scroll
  (() => {
    const items = $$(".reveal");
    if (!items.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14 });

    items.forEach(el => io.observe(el));
  })();

  // Toast helper
  const toast = (msg) => {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("in"));
    setTimeout(() => {
      t.classList.remove("in");
      setTimeout(() => t.remove(), 250);
    }, 1150);
  };

  // Copy helpers
  const copy = async (txt) => {
    try {
      await navigator.clipboard.writeText(txt);
      toast("Copied ✓");
    } catch {
      toast("Copy failed");
    }
  };

  const contactCard =
`Omar Yasser Fathy Hadeed
HR Manager
Email: oo484571@gmail.com
Phone: 01007926994 / 01000336547
LinkedIn: https://www.linkedin.com/in/omar-yasser-hadeed-b9677630b`;

  $("#btnCopyCard")?.addEventListener("click", () => copy(contactCard));
  $("#btnCopyAll")?.addEventListener("click", () => copy(contactCard));

  $("#btnMailNow")?.addEventListener("click", () => {
    window.location.href = "mailto:oo484571@gmail.com?subject=HR%20Opportunity&body=Hello%2C%0A%0A";
  });

  $("#btnCopyShort")?.addEventListener("click", () => {
    const t = $("#tplShort")?.textContent || "";
    copy(t);
  });

  $("#btnCopyLI")?.addEventListener("click", () => {
    const t = $("#tplLinkedIn")?.textContent || "";
    copy(t);
  });

  $("#btnCopyEmailTpl")?.addEventListener("click", () => {
    const t = $("#tplEmail")?.textContent || "";
    copy(t);
  });

  // Premium cursor glow (desktop only)
  (() => {
    const cur = document.querySelector(".cursor");
    const isTouch = matchMedia("(hover: none)").matches;
    if (!cur || isTouch) return;

    let x = innerWidth / 2, y = innerHeight / 2;
    let tx = x, ty = y;
    let shown = false;

    addEventListener("mousemove", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { cur.style.opacity = "1"; shown = true; }
    }, { passive: true });

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      cur.style.left = x + "px";
      cur.style.top = y + "px";
      requestAnimationFrame(tick);
    };
    tick();
  })();

  // Particles canvas
  (() => {
    const c = document.getElementById("fxParticles");
    if (!c) return;
    const ctx = c.getContext("2d", { alpha: true });
    if (!ctx) return;

    const st = {
      w: 0, h: 0,
      dpr: Math.min(2, devicePixelRatio || 1),
      pts: [],
      n: 70,
      mx: 0, my: 0
    };

    const resize = () => {
      st.w = innerWidth; st.h = innerHeight;
      c.width = Math.floor(st.w * st.dpr);
      c.height = Math.floor(st.h * st.dpr);
      c.style.width = st.w + "px";
      c.style.height = st.h + "px";
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
    };

    const rnd = (a, b) => a + Math.random() * (b - a);

    const init = () => {
      st.pts = Array.from({ length: st.n }, () => ({
        x: rnd(0, st.w),
        y: rnd(0, st.h),
        r: rnd(1.0, 2.2),
        vx: rnd(-0.35, 0.35),
        vy: rnd(-0.25, 0.25),
        a: rnd(0.22, 0.75)
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, st.w, st.h);

      const gx = st.mx || st.w / 2, gy = st.my || st.h / 3;
      const grd = ctx.createRadialGradient(gx, gy, 0, gx, gy, 220);
      grd.addColorStop(0, "rgba(60,231,255,0.12)");
      grd.addColorStop(1, "rgba(60,231,255,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, st.w, st.h);

      for (const p of st.pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -40) p.x = st.w + 40;
        if (p.x > st.w + 40) p.x = -40;
        if (p.y < -40) p.y = st.h + 40;
        if (p.y > st.h + 40) p.y = -40;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(234,240,255,${p.a})`;
        ctx.fill();
      }

      for (let i = 0; i < st.pts.length; i++) {
        for (let j = i + 1; j < st.pts.length; j++) {
          const a = st.pts[i], b = st.pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const max = 120;
          if (d2 < max * max) {
            const d = Math.sqrt(d2);
            const alpha = (1 - d / max) * 0.18;
            ctx.strokeStyle = `rgba(60,231,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    addEventListener("resize", () => { resize(); init(); }, { passive: true });
    addEventListener("mousemove", (e) => { st.mx = e.clientX; st.my = e.clientY; }, { passive: true });

    resize();
    init();
    draw();
  })();
});
