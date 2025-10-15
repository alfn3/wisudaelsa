document.addEventListener("DOMContentLoaded", function() {
    
    gsap.registerPlugin(ScrollTrigger);

    // --- ANIMASI LATAR BELAKANG: BUNGA JATUH PERLAHAN ---
    const canvas = document.getElementById('background-canvas');
    const backgroundConfetti = confetti.create(canvas, {
        resize: true,
        useWorker: true
    });

    function fallFlowers() {
        backgroundConfetti({
            particleCount: 1,
            startVelocity: 0,
            ticks: 200, // Durasi jatuh lebih lama
            origin: {
                x: Math.random(),
                y: Math.random() - 0.2 // Mulai dari atas layar
            },
            colors: ['#FFC0CB', '#FFB6C1', '#FF69B4', '#DB7093'], // Warna kelopak pink
            shapes: ['circle'], // Bentuk menyerupai kelopak
            gravity: 0.12, // Jatuh lebih lambat
            scalar: Math.random() * 1.5 + 0.5,
            drift: Math.random() * 2 - 1 // Bergerak ke kiri atau kanan
        });

        requestAnimationFrame(fallFlowers);
    }
    
    // Mulai animasi bunga jatuh
    fallFlowers();


    // --- ANIMASI UNTUK SETIAP JUDUL & SUBJUDUL SAAT SCROLL ---
    const sections = gsap.utils.toArray('.panel');
    sections.forEach(section => {
        const title = section.querySelector('.title');
        const subtitle = section.querySelector('.subtitle');

        gsap.to([title, subtitle], {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.2
        });
    });
    
    // Animasi Hero (tanpa scroll)
     gsap.to(".hero .title", { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: "power3.out" });
     gsap.from("h1", { opacity: 0, y: -50, duration: 1, delay: 0.2, ease: "power3.out" });


    // --- ANIMASI LEDAKAN BUNGA DI SECTION CELEBRATION ---
    function launchCelebrationFlowers() {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        
        const interval = setInterval(function() {
            if (Date.now() > animationEnd) {
                return clearInterval(interval);
            }

            confetti({
                particleCount: 5,
                startVelocity: 30,
                spread: 360,
                origin: { x: Math.random(), y: Math.random() - 0.2 },
                colors: ['#FFD700', '#FFC0CB', '#FFFFFF', '#FFB6C1'], // Warna emas, pink, putih
                shapes: ['star', 'circle'], // Bentuk bintang dan kelopak
                scalar: Math.random() * 1.2 + 0.8
            });
        }, 100);
    }
    
    ScrollTrigger.create({
        trigger: ".celebration",
        start: "top center",
        onEnter: () => {
            launchCelebrationFlowers();
        }
    });

 // ... semua kode animasi bunga & judul section tetap ada ...
    // Pastikan kode ini tetap ada untuk visualnya

    const audio = document.getElementById('background-music');
    const entryOverlay = document.getElementById('entry-overlay');
    const entryButton = document.getElementById('entry-button');

    // --- Logika Utama: Putar Musik Saat Tombol di Overlay Diklik ---
    entryButton.addEventListener('click', () => {
        console.log("Tombol diklik, memulai musik dan membuka halaman...");

        // 1. Putar musik (sekarang dijamin berhasil)
        audio.play().catch(error => {
            console.error("Gagal memutar audio:", error);
        });

        // 2. Sembunyikan overlay dengan animasi fade out yang mulus
        gsap.to(entryOverlay, {
            autoAlpha: 0, // autoAlpha akan mengubah opacity dan visibility
            duration: 1.2,
            onComplete: () => {
                // Hapus overlay dari DOM setelah animasi selesai agar tidak mengganggu
                entryOverlay.remove();
            }
        });
        
        // 3. Aktifkan scroll pada body setelah overlay hilang
        document.body.style.overflow = 'auto';
    });
    
    // Opsional: Cegah scroll saat overlay masih aktif
    document.body.style.overflow = 'hidden';
});