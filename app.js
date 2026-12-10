const eventsData = [
    {
      id: 1,
      title: "Surabaya Indie Music Fest 2026",
      category: "Konser & Pertunjukan",
      date: "Sabtu, 19 Des 2026 • 18:30 WIB",
      venue: "Jatim Expo, Surabaya",
      quotaLeft: 42,
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
      tiers: [
        { name: "Early Bird", price: 125000 },
        { name: "Regular", price: 175000 },
        { name: "VIP Standing", price: 300000 }
      ]
    },
    {
      id: 2,
      title: "National Software Architecture Workshop",
      category: "Seminar & Workshop",
      date: "Minggu, 20 Des 2026 • 09:00 WIB",
      venue: "Auditorium Pascasarjana ITS, Surabaya",
      quotaLeft: 18,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      tiers: [
        { name: "Mahasiswa", price: 50000 },
        { name: "Umum", price: 100000 }
      ]
    },
    {
      id: 3,
      title: "Olimpiade Algoritma & Data Pelajar",
      category: "Kegiatan Pendidikan",
      date: "Senin, 28 Des 2026 • 08:00 WIB",
      venue: "Gedung Robotika Kampus, Surabaya",
      quotaLeft: 65,
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
      tiers: [
        { name: "Individu", price: 75000 },
        { name: "Tim (3 Orang)", price: 200000 }
      ]
    },
    {
      id: 4,
      title: "East Java Culinary & Art Festival",
      category: "Festival & Pameran",
      date: "Jumat, 1 Jan 2027 • 15:00 WIB",
      venue: "Taman Surya Balai Kota, Surabaya",
      quotaLeft: 120,
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
      tiers: [
        { name: "Daily Pass", price: 35000 },
        { name: "All-Day VIP", price: 90000 }
      ]
    },
    {
      id: 5,
      title: "Surabaya Night Run Community 10K",
      category: "Kegiatan Komunitas",
      date: "Sabtu, 9 Jan 2027 • 19:30 WIB",
      venue: "Tunjungan Plaza Loop, Surabaya",
      quotaLeft: 9,
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
      tiers: [
        { name: "5K Fun Run", price: 150000 },
        { name: "10K Race Pack", price: 220000 }
      ]
    },
    {
      id: 6,
      title: "UI/UX & Product Design Bootcamp",
      category: "Seminar & Workshop",
      date: "Minggu, 17 Jan 2027 • 10:00 WIB",
      venue: "Coworking Space Darmo, Surabaya",
      quotaLeft: 25,
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
      tiers: [
        { name: "Regular", price: 85000 },
        { name: "VIP + Portfolio Review", price: 150000 }
      ]
    }
  ];
  
  const formatRupiah = (num) => "Rp" + num.toLocaleString("id-ID");
  
  const eventGrid = document.getElementById("eventGrid");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const categorySelect = document.getElementById("categorySelect");
  let activeCategory = "all";
  
  function renderEvents() {
    const keyword = searchInput.value.trim().toLowerCase();
  
    const filtered = eventsData.filter((ev) => {
      const matchCat = activeCategory === "all" || ev.category === activeCategory;
      const matchKey =
        ev.title.toLowerCase().includes(keyword) ||
        ev.venue.toLowerCase().includes(keyword);
      return matchCat && matchKey;
    });
  
    if (filtered.length === 0) {
      eventGrid.innerHTML = "";
      emptyState.classList.remove("d-none");
      return;
    }
  
    emptyState.classList.add("d-none");
    eventGrid.innerHTML = filtered
      .map((ev) => {
        const startPrice = Math.min(...ev.tiers.map((t) => t.price));
        return `
        <div class="col-md-6 col-lg-4">
          <div class="event-card h-100 d-flex flex-column">
            <div class="position-relative">
              <img src="${ev.image}" alt="${ev.title}" class="event-thumb" />
              <span class="category-badge">${ev.category}</span>
            </div>
            <div class="p-4 d-flex flex-column flex-grow-1">
              <div class="small text-secondary-blue fw-semibold mb-1">
                <i class="bi bi-calendar3 me-1"></i>${ev.date}
              </div>
              <h5 class="fw-bold text-primary-dark mb-2">${ev.title}</h5>
              <p class="small text-muted mb-3">
                <i class="bi bi-geo-alt me-1"></i>${ev.venue}
              </p>
              <div class="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                <div>
                  <div class="extra-small text-muted">Mulai dari</div>
                  <div class="fw-bold text-primary-dark">${formatRupiah(startPrice)}</div>
                  <div class="extra-small text-success fw-medium">Sisa ${ev.quotaLeft} tiket</div>
                </div>
                <button class="btn btn-primary-tiketin btn-sm px-3 py-2 fw-semibold" onclick="openBooking(${ev.id})">
                  Pesan Tiket
                </button>
              </div>
            </div>
          </div>
        </div>`;
      })
      .join("");
  }
  
  // Filter Pills
  document.querySelectorAll(".pill-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill-filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      categorySelect.value = activeCategory;
      renderEvents();
    });
  });
  
  // Hero Search Form
  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    activeCategory = categorySelect.value;
    document.querySelectorAll(".pill-filter").forEach((b) => {
      b.classList.toggle("active", b.dataset.cat === activeCategory);
    });
    renderEvents();
    document.getElementById("katalog-event").scrollIntoView({ behavior: "smooth" });
  });
  
  document.getElementById("resetFilterBtn").addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    categorySelect.value = "all";
    document.querySelectorAll(".pill-filter").forEach((b) => {
      b.classList.toggle("active", b.dataset.cat === "all");
    });
    renderEvents();
  });
  
  // Modal Simulasi Booking & Perhitungan Harga PRD (Subtotal + Admin Rp5.000)
  const bookingModal = new bootstrap.Modal(document.getElementById("bookingModal"));
  const modalTicketTier = document.getElementById("modalTicketTier");
  const modalTicketQty = document.getElementById("modalTicketQty");
  
  window.openBooking = function (eventId) {
    const ev = eventsData.find((item) => item.id === eventId);
    if (!ev) return;
  
    document.getElementById("modalEventTitle").textContent = ev.title;
    document.getElementById("modalEventMeta").textContent = `${ev.date} • ${ev.venue}`;
  
    modalTicketTier.innerHTML = ev.tiers
      .map((t) => `<option value="${t.price}">${t.name} — ${formatRupiah(t.price)}</option>`)
      .join("");
  
    modalTicketQty.value = 1;
    updateSummary();
    bookingModal.show();
  };
  
  function updateSummary() {
    const unitPrice = parseInt(modalTicketTier.value || 0, 10);
    const qty = Math.max(1, Math.min(5, parseInt(modalTicketQty.value || 1, 10)));
    const adminFee = 5000;
    const subtotal = unitPrice * qty;
    const total = subtotal + adminFee;
  
    document.getElementById("summarySubtotal").textContent = formatRupiah(subtotal);
    document.getElementById("summaryTotal").textContent = formatRupiah(total);
  }
  
  modalTicketTier.addEventListener("change", updateSummary);
  modalTicketQty.addEventListener("input", updateSummary);
  
  document.getElementById("confirmBookingBtn").addEventListener("click", () => {
    const code = "BKG-" + Math.floor(100000 + Math.random() * 900000);
    bookingModal.hide();
    alert(`Booking berhasil dibuat dengan kode ${code}!\nStok tiket direservasi selama 15 menit untuk pembayaran.`);
  });
  
  // Modal Login / Register Toggle
  const authModalEl = document.getElementById("authModal");
  authModalEl.addEventListener("show.bs.modal", (event) => {
    const mode = event.relatedTarget?.getAttribute("data-mode") || "login";
    const isRegister = mode === "register";
    document.getElementById("authModalTitle").textContent = isRegister ? "Daftar Akun TIKETIN" : "Masuk ke TIKETIN";
    document.getElementById("nameFieldGroup").classList.toggle("d-none", !isRegister);
  });
  
  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    bootstrap.Modal.getInstance(authModalEl).hide();
    alert("Autentikasi berhasil! Mengarahkan ke Dashboard...");
  });
  
  // Initial Render
  renderEvents();