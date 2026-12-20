(() => {
    const canvas = document.getElementById("starfieldCanvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const motionToggleBtn = document.getElementById("motionToggleBtn");
    const motionToggleLabel = document.getElementById("motionToggleLabel");

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let motionPaused = reducedMotionQuery.matches;
    let animationFrameId = null;

    /* ------------------------------------------------------------------
       1. Kanvas Starfield: Bintang Jatuh Biru Bercahaya, Kilau 4-Sudut, & Debu Kosmos
       ------------------------------------------------------------------ */
    const dustStars = [];
    const sparkStars = [];
    const blueMeteors = [];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let lastTimestamp = 0;
    let spawnAccumulator = 0;

    const DUST_PALETTE = [
        "244, 246, 255", // putih bintang
        "125, 211, 252", // biru es
        "196, 181, 253"  // lavender lembut
    ];

    function buildStars() {
        dustStars.length = 0;
        sparkStars.length = 0;

        const area = width * height;
        const dustCount = Math.min(200, Math.max(85, Math.floor(area / 7500)));
        const sparkCount = Math.min(34, Math.max(14, Math.floor(area / 36000)));

        for (let i = 0; i < dustCount; i += 1) {
            const depth = 0.25 + Math.random() * 0.95;
            const colorIdx = Math.random() < 0.35 ? 1 : (Math.random() < 0.55 ? 2 : 0);
            dustStars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: 0.65 + depth * 1.15,
                depth,
                baseAlpha: 0.35 + Math.random() * 0.58,
                twinkleSpeed: 0.9 + Math.random() * 2.2,
                twinklePhase: Math.random() * Math.PI * 2,
                driftX: (0.015 + depth * 0.04) * 14,
                driftY: (0.01 + depth * 0.025) * 10,
                rgb: DUST_PALETTE[colorIdx]
            });
        }

        for (let i = 0; i < sparkCount; i += 1) {
            const depth = 0.4 + Math.random() * 0.7;
            sparkStars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: 5 + Math.random() * 7.5,
                depth,
                twinkleSpeed: 1.2 + Math.random() * 2.0,
                twinklePhase: Math.random() * Math.PI * 2,
                driftX: depth * 8,
                driftY: depth * 5,
                isBlue: Math.random() < 0.48
            });
        }
    }

    function createBlueMeteor(prewarm) {
        // Sudut jatuh diagonal (~36-44 derajat ke kanan-bawah) seperti referensi
        const angle = (36 + Math.random() * 8) * (Math.PI / 180);
        const speed = 420 + Math.random() * 340;
        const fromTop = Math.random() < 0.72;

        let startX = fromTop ? width * (Math.random() * 0.95 - 0.15) : -80;
        let startY = fromTop ? -60 : height * (Math.random() * 0.45);

        const maxLife = 1.25 + Math.random() * 1.1;
        const life = prewarm ? Math.random() * (maxLife * 0.7) : 0;

        startX += Math.cos(angle) * speed * life;
        startY += Math.sin(angle) * speed * life;

        return {
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            length: 110 + Math.random() * 130,
            thickness: 1.8 + Math.random() * 1.6,
            headRadius: 3.0 + Math.random() * 2.2,
            life,
            maxLife
        };
    }

    function seedInitialMeteors() {
        blueMeteors.length = 0;
        const targetCount = width < 720 ? 5 : 8;
        for (let i = 0; i < targetCount; i += 1) {
            blueMeteors.push(createBlueMeteor(true));
        }
    }

    function drawFourPointStar(cx, cy, outerRadius, color, alpha) {
        const inner = outerRadius * 0.24;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -outerRadius);
        ctx.lineTo(inner, -inner);
        ctx.lineTo(outerRadius, 0);
        ctx.lineTo(inner, inner);
        ctx.lineTo(0, outerRadius);
        ctx.lineTo(-inner, inner);
        ctx.lineTo(-outerRadius, 0);
        ctx.lineTo(-inner, -inner);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawFrame(dt, elapsedSeconds) {
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);

        const scrollRatio = window.scrollY * 0.08;

        // 1. Debu bintang latar
        for (let i = 0; i < dustStars.length; i += 1) {
            const s = dustStars[i];
            if (dt > 0) {
                s.x += s.driftX * dt;
                s.y += s.driftY * dt;
                if (s.x > width + 10) s.x = -10;
                if (s.y > height + 10) s.y = -10;
            }

            const twinkle = dt > 0
                ? 0.55 + 0.45 * Math.sin(elapsedSeconds * s.twinkleSpeed + s.twinklePhase)
                : 0.85;
            const alpha = Math.min(1, s.baseAlpha * twinkle);

            const drawX = (s.x - currentPointerX * s.depth * 26 + width * 2) % width;
            const drawY = (s.y - currentPointerY * s.depth * 26 - scrollRatio * s.depth + height * 12) % height;

            ctx.beginPath();
            ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${s.rgb}, ${alpha.toFixed(3)})`;
            ctx.fill();
        }

        // 2. Bintang kilau 4-sudut (✦)
        for (let i = 0; i < sparkStars.length; i += 1) {
            const sp = sparkStars[i];
            if (dt > 0) {
                sp.x += sp.driftX * dt;
                sp.y += sp.driftY * dt;
                if (sp.x > width + 20) sp.x = -20;
                if (sp.y > height + 20) sp.y = -20;
            }

            const pulse = dt > 0
                ? 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsedSeconds * sp.twinkleSpeed + sp.twinklePhase))
                : 0.85;
            const drawX = (sp.x - currentPointerX * sp.depth * 32 + width * 2) % width;
            const drawY = (sp.y - currentPointerY * sp.depth * 32 - scrollRatio * sp.depth * 1.15 + height * 12) % height;
            const color = sp.isBlue ? "#7DD3FC" : "#F4F6FF";

            drawFourPointStar(drawX, drawY, sp.size * (0.75 + 0.3 * pulse), color, pulse * 0.92);
        }

        // 3. Hujan bintang biru jatuh bercahaya
        const maxActive = width < 720 ? 5 : 9;
        if (dt > 0) {
            spawnAccumulator += dt;
            if (blueMeteors.length < maxActive && spawnAccumulator >= 0.26) {
                blueMeteors.push(createBlueMeteor(false));
                spawnAccumulator = 0;
            }
        }

        for (let i = blueMeteors.length - 1; i >= 0; i -= 1) {
            const m = blueMeteors[i];
            if (dt > 0) {
                m.life += dt;
                m.x += m.vx * dt;
                m.y += m.vy * dt;
            }

            if (m.life >= m.maxLife || m.x - m.length > width + 80 || m.y - m.length > height + 80) {
                if (dt > 0) {
                    blueMeteors.splice(i, 1);
                }
                continue;
            }

            const progress = m.life / m.maxLife;
            const fadeEnvelope = Math.sin(Math.min(1, progress) * Math.PI);
            const mag = Math.hypot(m.vx, m.vy) || 1;
            const ux = m.vx / mag;
            const uy = m.vy / mag;
            const tailX = m.x - ux * m.length;
            const tailY = m.y - uy * m.length;

            // Ekor gradasi biru cyan-indigo
            const tailGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
            tailGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
            tailGrad.addColorStop(0.45, `rgba(59, 130, 246, ${(fadeEnvelope * 0.48).toFixed(3)})`);
            tailGrad.addColorStop(0.85, `rgba(125, 211, 252, ${(fadeEnvelope * 0.88).toFixed(3)})`);
            tailGrad.addColorStop(1, `rgba(224, 242, 254, ${(fadeEnvelope * 0.98).toFixed(3)})`);

            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = tailGrad;
            ctx.lineWidth = m.thickness;
            ctx.lineCap = "round";
            ctx.stroke();

            // Halo cahaya biru pada kepala bintang jatuh
            const glowGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.headRadius * 4.5);
            glowGrad.addColorStop(0, `rgba(224, 242, 254, ${(fadeEnvelope * 0.98).toFixed(3)})`);
            glowGrad.addColorStop(0.35, `rgba(56, 189, 248, ${(fadeEnvelope * 0.65).toFixed(3)})`);
            glowGrad.addColorStop(1, "rgba(56, 189, 248, 0)");

            ctx.beginPath();
            ctx.arc(m.x, m.y, m.headRadius * 4.5, 0, Math.PI * 2);
            ctx.fillStyle = glowGrad;
            ctx.fill();

            // Kilau silang kecil di ujung kepala bintang
            drawFourPointStar(m.x, m.y, m.headRadius * 2.1, "#E0F2FE", fadeEnvelope * 0.92);
        }
    }

    function resizeCanvas() {
        if (!canvas || !ctx) return;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildStars();
        seedInitialMeteors();
        drawFrame(0, 0);
    }

    function animate(timestamp) {
        if (motionPaused) {
            animationFrameId = null;
            return;
        }

        if (!lastTimestamp) lastTimestamp = timestamp;
        const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
        lastTimestamp = timestamp;

        currentPointerX += (targetPointerX - currentPointerX) * 0.06;
        currentPointerY += (targetPointerY - currentPointerY) * 0.06;

        drawFrame(dt, timestamp / 1000);
        animationFrameId = window.requestAnimationFrame(animate);
    }

    function applyMotionState() {
        document.body.classList.toggle("motion-paused", motionPaused);

        if (motionToggleBtn) {
            motionToggleBtn.setAttribute("aria-pressed", String(motionPaused));
            motionToggleBtn.setAttribute(
                "aria-label",
                motionPaused ? "Putar animasi bintang jatuh" : "Jeda animasi bintang jatuh"
            );
        }

        if (motionToggleLabel) {
            motionToggleLabel.textContent = motionPaused ? "Putar Bintang" : "Jeda Bintang";
        }

        if (motionPaused) {
            if (animationFrameId) {
                window.cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
            if (blueMeteors.length === 0) seedInitialMeteors();
            drawFrame(0, 0);
        } else if (!animationFrameId) {
            lastTimestamp = 0;
            animationFrameId = window.requestAnimationFrame(animate);
        }
    }

    window.addEventListener("pointermove", (event) => {
        if (motionPaused) return;
        targetPointerX = (event.clientX / Math.max(1, window.innerWidth)) - 0.5;
        targetPointerY = (event.clientY / Math.max(1, window.innerHeight)) - 0.5;
    }, { passive: true });

    window.addEventListener("resize", resizeCanvas);

    if (motionToggleBtn) {
        motionToggleBtn.addEventListener("click", () => {
            motionPaused = !motionPaused;
            applyMotionState();
        });
    }

    reducedMotionQuery.addEventListener("change", (event) => {
        motionPaused = event.matches;
        applyMotionState();
    });

    /* ------------------------------------------------------------------
       2. Fallback Foto Profil ke Monogram Inisial (R-23)
       ------------------------------------------------------------------ */
    const profilePhoto = document.getElementById("profilePhoto");
    if (profilePhoto) {
        profilePhoto.addEventListener("error", () => {
            profilePhoto.hidden = true;
        });
        if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
            profilePhoto.hidden = true;
        }
    }

    /* ------------------------------------------------------------------
       3. Menu Navigasi Mobile (R-03, R-32)
       ------------------------------------------------------------------ */
    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const primaryNavMenu = document.getElementById("primaryNavMenu");

    function setMenuOpen(isOpen) {
        if (!menuToggleBtn || !primaryNavMenu) return;
        menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
        primaryNavMenu.classList.toggle("is-open", isOpen);
    }

    if (menuToggleBtn && primaryNavMenu) {
        menuToggleBtn.addEventListener("click", () => {
            const expanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
            setMenuOpen(!expanded);
        });

        primaryNavMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && primaryNavMenu.classList.contains("is-open")) {
                setMenuOpen(false);
                menuToggleBtn.focus();
            }
        });
    }

    /* ------------------------------------------------------------------
       4. Filter Keahlian (R-26, R-27)
       ------------------------------------------------------------------ */
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const skillItems = Array.from(document.querySelectorAll("#skillsList .skill-stat-row"));
    const skillsFilterEmpty = document.getElementById("skillsFilterEmpty");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selected = btn.dataset.filter || "all";

            filterButtons.forEach((other) => {
                const active = other === btn;
                other.classList.toggle("is-active", active);
                other.setAttribute("aria-pressed", String(active));
            });

            let visibleCount = 0;
            skillItems.forEach((item) => {
                const level = item.dataset.level || "";
                const show = selected === "all" || level.toLowerCase() === selected.toLowerCase();
                item.hidden = !show;
                if (show) visibleCount += 1;
            });

            if (skillsFilterEmpty) {
                skillsFilterEmpty.hidden = visibleCount > 0;
            }
        });
    });

    /* ------------------------------------------------------------------
       5. Modal Detail Proyek (R-26, R-32)
       ------------------------------------------------------------------ */
    const projectModal = document.getElementById("projectModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalIndex = document.getElementById("modalIndex");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalTechList = document.getElementById("modalTechList");
    let lastFocusedTrigger = null;

    function openProjectModal(triggerBtn) {
        if (!projectModal) return;
        lastFocusedTrigger = triggerBtn;

        const id = triggerBtn.dataset.id || "";
        const title = triggerBtn.dataset.title || "Proyek";
        const desc = triggerBtn.dataset.desc || "";
        const techRaw = triggerBtn.dataset.tech || "";

        if (modalIndex) modalIndex.textContent = id ? `Proyek #${id}` : "Detail Proyek";
        if (modalTitle) modalTitle.textContent = title;
        if (modalDesc) modalDesc.textContent = desc;

        if (modalTechList) {
            modalTechList.innerHTML = "";
            techRaw
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
                .forEach((tech) => {
                    const li = document.createElement("li");
                    li.textContent = tech;
                    modalTechList.appendChild(li);
                });
        }

        if (typeof projectModal.showModal === "function") {
            projectModal.showModal();
        } else {
            projectModal.setAttribute("open", "");
        }
    }

    function closeProjectModal() {
        if (!projectModal) return;
        if (typeof projectModal.close === "function") {
            projectModal.close();
        } else {
            projectModal.removeAttribute("open");
        }
        if (lastFocusedTrigger) {
            lastFocusedTrigger.focus();
            lastFocusedTrigger = null;
        }
    }

    document.querySelectorAll(".project-detail-btn").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn));
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeProjectModal);
    }

    if (projectModal) {
        projectModal.addEventListener("click", (event) => {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });

        projectModal.addEventListener("close", () => {
            if (lastFocusedTrigger) {
                lastFocusedTrigger.focus();
                lastFocusedTrigger = null;
            }
        });
    }

    /* ------------------------------------------------------------------
       6. Formulir Kontak dengan Status Loading, Sukses & Error (R-27)
       ------------------------------------------------------------------ */
    const contactForm = document.getElementById("contactForm");
    const submitContactBtn = document.getElementById("submitContactBtn");
    const resultEl = document.getElementById("result");

    function setFeedback(type, message) {
        if (!resultEl) return;
        resultEl.hidden = false;
        resultEl.className = `form-feedback form-feedback--${type}`;
        resultEl.textContent = message;
    }

    if (contactForm) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const namaInput = document.getElementById("nama");
            const emailInput = document.getElementById("email");
            const pesanInput = document.getElementById("pesan");

            const nama = namaInput ? namaInput.value.trim() : "";
            const email = emailInput ? emailInput.value.trim() : "";
            const pesan = pesanInput ? pesanInput.value.trim() : "";

            if (!nama || !email || !pesan) {
                setFeedback("error", "Gagal: harap isi nama lengkap, alamat email, dan pesan Anda.");
                if (!nama && namaInput) namaInput.focus();
                else if (!email && emailInput) emailInput.focus();
                else if (pesanInput) pesanInput.focus();
                return;
            }

            if (emailInput && !emailInput.checkValidity()) {
                setFeedback("error", "Gagal: format alamat email belum valid.");
                emailInput.focus();
                return;
            }

            if (submitContactBtn) {
                submitContactBtn.disabled = true;
                submitContactBtn.textContent = "Mengirim...";
            }
            setFeedback("loading", "Sedang mengirim pesan Anda...");

            try {
                const response = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ nama, email, pesan })
                });

                if (response.ok) {
                    setFeedback("success", "Berhasil: pesan Anda sudah terkirim.");
                    contactForm.reset();
                } else {
                    setFeedback("error", "Gagal mengirim pesan. Periksa kembali isian formulir Anda.");
                }
            } catch (error) {
                setFeedback("error", "Gagal terhubung ke server. Coba kirim ulang beberapa saat lagi.");
            } finally {
                if (submitContactBtn) {
                    submitContactBtn.disabled = false;
                    submitContactBtn.textContent = "Kirim Pesan";
                }
            }
        });
    }

    resizeCanvas();
    applyMotionState();
})();
