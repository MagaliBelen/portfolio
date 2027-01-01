
        // 1. DATOS DE CASOS DE ESTUDIO
        const caseStudies = [
            {
                tag: "Gastronomía UX + Fullstack · Código privado",
                title: "Pan Comido — Gestión Gastronómica",
                desc: "Proyecto grupal final de carrera: plataforma integral para comercios gastronómicos que unifica mesas, comandas, carta y operación diaria en una interfaz ágil pensada para hora pico.",
                challenge: "La operación dependía de planillas sueltas y comandas lentas que generaban errores y demoras entre salón, cocina y caja.",
                impact: "Caso de estudio end-to-end (sin repositorio público); flujo unificado por rol y lectura inmediata de estados en salón y cocina.",
                stack: ["UX/UI", "HTML", "CSS", "JavaScript", "PostgreSQL", "Supabase", "Angular", ".NET Core", "Signal R", "Azure"],
                shots: [
                    {src: "./img/Presentacion comercial.jpg", alt: "Vista desde el punto de vista del gerente"},
                    {src: "./img/Presentacion comercial2.jpg", alt: "Vista desde el punto de vista del comensal"}
                ]
            },
            {
                tag: "Hospitality UX + Fullstack · Código privado",
                title: "PensionSP Pro / HotelSP — Gestión Hotelera",
                desc: "Plataforma operativa para hoteles, pensiones y estadías corporativas con matriz de habitaciones, check-in/check-out, gobernanza, mantenimiento, facturación y cuentas B2B.",
                challenge: "Coordinar turnos de limpieza, reparaciones y cobros en tiempo real sin pisar reservas ni perder trazabilidad de saldos.",
                impact: "Caso de estudio privado; vistas de alta densidad para recepción y analítica operativa con indicadores de mora por antigüedad.",
                stack: ["UX/UI", "Figma", "TypeScript", "HTML", "CSS", "SQL", "React"]
            },
            {
                tag: "Design System · Código privado",
                title: "Sistema de Diseño",
                desc: "Librería de Web Components y tokens CSS en monorepo con grilla de 8px, escala tipográfica, variantes de componentes, documentación en Storybook y pruebas unitarias.",
                challenge: "Evitar duplicación de estilos y desfasajes visuales entre equipos de diseño y aplicaciones de escritorio/web.",
                impact: "Caso de estudio privado; base reutilizable con Lit, TypeScript, Vite, Vitest y Bun para acelerar entregas.",
                stack: ["Figma", "Lit", "TypeScript", "CSS Custom Properties", "Storybook", "Vite"]
            },
            {
                tag: "Backoffice UX + Fullstack · Código privado",
                title: "Gestor de Encuestas Laborales — Plataforma Interna",
                desc: "Sistema para diseñar, distribuir y consolidar relevamientos internos con control de acceso, estados de respuesta y tableros de lectura ejecutiva.",
                challenge: "Reemplazar formularios dispersos y planillas manuales por un flujo auditable con validación de datos.",
                impact: "Caso de estudio privado; reducción de tiempos de compilación y mayor claridad en el seguimiento por área.",
                stack: ["JavaScript", "PHP", "PostgreSQL", "HTML", "CSS"]
            },
            {
                tag: "WMS & Trazabilidad · Código privado",
                title: "Trazabilidad y Recepción Logística",
                desc: "Interfaces de escritorio para estaciones de recepción, procesamiento y preparación, incluyendo desconsolidación de pallets, escaneo por caja e impresión de remitos.",
                challenge: "Minimizar errores de carga y cuellos de botella en operadores que trabajan con escaneo continuo.",
                impact: "Caso de estudio privado; flujos ergonómicos por estación y trazabilidad de punta a punta sobre inventario.",
                stack: ["UX/UI", "Python", "SQL", "HTML", "CSS", "JavaScript",]
            },
            {
                tag: "Marketing & CMS · Código privado",
                title: "Landing Corporativa — WordPress",
                desc: "Sitio de aterrizaje comercial construido sobre WordPress con estructura modular, jerarquía visual orientada a conversión y carga optimizada.",
                challenge: "Entregar una presencia editable por el equipo no técnico sin romper el ritmo visual ni la responsive design.",
                impact: "Caso de estudio privado; publicación ágil de secciones y campañas manteniendo consistencia de marca.",
                stack: ["WordPress", "PHP", "CSS", "JavaScript", "MySQL", "UX/UI"]
            },
            {
                tag: "Side Project · Código público",
                title: "Combinador de Colores para Prendas",
                desc: "Proyecto personal hecho por entretenimiento: subís una foto de cualquier prenda, la app identifica su color principal y propone combinaciones armónicas listas para armar looks.",
                challenge: "Traducir teoría del color en una experiencia rápida, visual y fácil de entender desde cualquier dispositivo.",
                impact: "Repositorio público en GitHub; exploración práctica de procesamiento de imágenes, paletas dinámicas y UI interactiva.",
                stack: ["HTML", "CSS", "JavaScript"]              
            }
        ];

        // 2. SISTEMA DE NOTIFICACIONES TOAST
        let toastTimeout;
        function showToast(msg) {
            const toast = document.getElementById('toast-box');
            const text = document.getElementById('toast-message');
            text.textContent = msg;
            toast.classList.remove('translate-y-24', 'opacity-0');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3200);
        }

        // 3. MODAL DE CASOS DE ESTUDIO
        // 3. MODAL DE CASOS DE ESTUDIO
        function openCaseStudy(index) {
            const item = caseStudies[index];
            if (!item) return;

            document.getElementById('modal-tag').textContent = item.tag;
            document.getElementById('modal-title').textContent = item.title;
            document.getElementById('modal-desc').textContent = item.desc;
            document.getElementById('modal-challenge').textContent = item.challenge;
            document.getElementById('modal-impact').textContent = item.impact;

            const stackContainer = document.getElementById('modal-stack');
            stackContainer.innerHTML = (item.stack || []).map(tech =>
                `<span class="px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-neonCyan">${tech}</span>`
            ).join('');

            renderModalGallery(item);

            const modal = document.getElementById('case-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeCaseStudy() {
            const modal = document.getElementById('case-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');

            const wrap = document.getElementById('modal-gallery-wrap');
            const grid = document.getElementById('modal-gallery');
            if (grid) grid.innerHTML = '';
            if (wrap) wrap.classList.add('hidden');
        }

        // Cerrar modal al hacer clic fuera
        document.getElementById('case-modal').addEventListener('click', (e) => {
            if (e.target.id === 'case-modal') closeCaseStudy();
        });

        // 4. FILTROS DE PROYECTOS
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => {
                    b.classList.remove('bg-white', 'text-dark');
                    b.classList.add('bg-white/5', 'text-gray-300');
                });
                btn.classList.remove('bg-white/5', 'text-gray-300');
                btn.classList.add('bg-white', 'text-dark');

                const filter = btn.dataset.filter;
                projectCards.forEach(card => {
                    const categories = card.dataset.category;
                    if (filter === 'all' || categories.includes(filter)) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // 5. LABORATORIO UI EN VIVO
        let currentLabColor = '#FF4D6D';
        const radiusSlider = document.getElementById('radius-slider');
        const glowSlider = document.getElementById('glow-slider');

        function updateLabUI() {
            const radius = radiusSlider.value;
            const glow = glowSlider.value;
            const opacity = (glow / 100).toFixed(2);

            document.getElementById('radius-value').textContent = `${radius}px`;
            document.getElementById('glow-value').textContent = `${glow}%`;

            const card = document.getElementById('lab-preview-card');
            const badge = document.getElementById('lab-badge');
            const icon = document.getElementById('lab-icon');
            const cta = document.getElementById('lab-cta');

            // Convertir hex a rgba para sombra
            const r = parseInt(currentLabColor.slice(1, 3), 16);
            const g = parseInt(currentLabColor.slice(3, 5), 16);
            const b = parseInt(currentLabColor.slice(5, 7), 16);

            card.style.borderColor = currentLabColor;
            card.style.borderRadius = `${radius}px`;
            card.style.boxShadow = `0 20px 50px rgba(${r}, ${g}, ${b}, ${opacity})`;

            badge.style.backgroundColor = currentLabColor;
            badge.style.borderRadius = `${Math.max(6, Math.round(radius * 0.5))}px`;
            icon.style.color = currentLabColor;
            cta.style.backgroundColor = currentLabColor;
            cta.style.borderRadius = `${Math.max(8, Math.round(radius * 0.6))}px`;

            document.getElementById('lab-code-output').textContent =
                `const themeToken = {
  accent: "${currentLabColor}",
  radius: "${radius}px",
  glowOpacity: ${opacity}
};`;
        }

        function setLabColor(hex, name) {
            currentLabColor = hex;
            updateLabUI();
            showToast(`Token actualizado a ${name}`);
        }

        radiusSlider.addEventListener('input', updateLabUI);
        glowSlider.addEventListener('input', updateLabUI);

        function triggerConfettiToast() {
            showToast('¡Microinteracción ejecutada a 60fps! ✨');
        }

        // 6. COPIAR EMAIL Y ENVÍO DE FORMULARIO
        function copyEmail() {
            const emailText = document.getElementById('email-text').textContent;
            const tempInput = document.createElement('input');
            tempInput.value = emailText;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showToast('Email copiado al portapapeles 📋');
        }

        function handleContactSubmit(e) {
            e.preventDefault();
            e.target.reset();
            showToast('¡Mensaje enviado! Te responderé en menos de 24h 🚀');
        }

        // 7. EFECTO PARALLAX EN OBJETOS FLOTANTES DEL HERO
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            document.querySelectorAll('.parallax-obj').forEach(el => {
                const speed = parseFloat(el.dataset.parallax || 15);
                el.style.transform = `translate3d(${x * speed}px, ${y * speed}px, 0)`;
            });
        });

        // 8. INCLINACIÓN 3D EN TARJETAS DE PROYECTOS
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            });
        });

        // 9. ANIMACIÓN REVEAL AL HACER SCROLL
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {threshold: 0.12});

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // 10. CANVAS DE PARTÍCULAS GEOMÉTRICAS FLOTANTES
        const canvas = document.getElementById('particle-canvas');
        const ctx = canvas.getContext('2d');
        let particles = [];
        const colors = ['#FF4D6D', '#00F5D4', '#9B5DE5', '#FEE440'];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function initParticles() {
            particles = [];
            const count = Math.min(28, Math.floor(window.innerWidth / 45));
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 5 + 2,
                    speedX: (Math.random() - 0.5) * 0.6,
                    speedY: (Math.random() - 0.5) * 0.6,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    shape: i % 3 // 0: círculo, 1: cuadrado rotado, 2: aro
                });
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.fillStyle = p.color;
                ctx.strokeStyle = p.color;
                ctx.lineWidth = 1.5;

                if (p.shape === 0) {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                    ctx.fill();
                } else if (p.shape === 1) {
                    ctx.rotate(Math.PI / 4);
                    ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size + 1.5, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.restore();
            });
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });

        window.onload = function () {
            resizeCanvas();
            initParticles();
            animateParticles();
        };

        // BOTÓN FLOTANTE PARA SUBIR AL INICIO
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
                scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
            } else {
                scrollTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
                scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
            }
        });

        function scrollToTop() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        }


        //GALERIA DE FOTOS EN MODAL
        function renderModalGallery(project) {
            const wrap = document.getElementById('modal-gallery-wrap');
            const grid = document.getElementById('modal-gallery');
            if (!wrap || !grid) return;

            if (!project.shots || project.shots.length === 0) {
                grid.innerHTML = '';
                wrap.classList.add('hidden');
                return;
            }

            grid.innerHTML = project.shots.map(shot => `
                <figure class="group relative overflow-hidden rounded-2xl border border-white/10 bg-dark/80">
                    <img src="${encodeURI(shot.src)}" alt="${shot.alt}" loading="lazy"
                        class="h-40 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105">
                    <figcaption class="px-3 py-2 text-[11px] text-gray-300 bg-black/50 backdrop-blur-sm">
                        ${shot.alt}
                    </figcaption>
                </figure>
            `).join('');

            wrap.classList.remove('hidden');
        }


