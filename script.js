let currentProductTitle = "";
let selectedUnit = ""; // Penentu apakah user sudah pilih atau belum

function openModal(title, desc, image, element) {
    // PROTEKSI: Jika element punya data-status="habis", hentikan fungsi di sini
    if (element && element.getAttribute('data-status') === 'habis') {
        console.log("Produk habis, modal tidak dibuka.");
        return; // Fungsi berhenti, modal tidak akan muncul
    }

    // --- Kode di bawah ini hanya jalan jika statusnya BUKAN habis ---
    selectedUnit = ""; 
    const radios = document.getElementsByName('unit');
    radios.forEach(r => r.checked = false);

    currentProductTitle = title;
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    
    const modalImg = document.getElementById('modalImg');
    if(modalImg) {
        modalImg.src = image; 
    }

    document.getElementById('productModal').style.display = 'flex';
}

function updateWAUnits(unit) {
    // 1. Simpan satuan yang dipilih
    selectedUnit = unit; 
    
    // 2. Data Admin dan Pesan
    const noAdminSeto = "62895397768008"; 
    const noAdminIsma = "6289515033698";
    const pesan = `Halo Kaesar Farm, saya ingin bertanya harga terbaru dan memesan produk: *${currentProductTitle}* (Satuan: ${unit}). Apakah stok tersedia?`;
    const encodedPesan = encodeURIComponent(pesan);

    // 3. Ambil elemen tombol WA
    const linkAdmin1 = document.getElementById('waAdmin1');
    const linkAdmin2 = document.getElementById('waAdmin2');

    // 4. Update link dan pasang fungsi RESET otomatis saat tombol WA DIKLIK
    if (linkAdmin1) {
        linkAdmin1.href = `https://wa.me/${noAdminSeto}?text=${encodedPesan}`;
        linkAdmin1.onclick = function() { resetPilihan(); };
    }
    
    if (linkAdmin2) {
        linkAdmin2.href = `https://wa.me/${noAdminIsma}?text=${encodedPesan}`;
        linkAdmin2.onclick = function() { resetPilihan(); };
    }
}

// Fungsi terpisah untuk mereset tampilan agar kode lebih rapi
function resetPilihan() {
    // Beri jeda sedikit agar browser sempat memproses buka tab WA
    setTimeout(function() {
        document.querySelectorAll('input[name="unit"]').forEach(radio => {
            radio.checked = false;
        });
        
        // Kembalikan variabel ke null
        selectedUnit = null;
        
        console.log("Pilihan otomatis di-reset setelah klik WhatsApp.");
    }, 1000); // Jeda 1 detik setelah klik WA
}

function checkSelection(event) {
    if (!selectedUnit) {
        event.preventDefault();
        // Memanggil toast dengan tema pesan yang profesional
        showToast("Mohon pilih satuan (Kg/Biji) terlebih dahulu");
    } else {
        const url = event.currentTarget.href;
        window.open(url, '_blank');
        event.preventDefault();
    }
}

function showToast(message) {
    const toast = document.getElementById('custom-toast');
    toast.innerText = message;
    toast.classList.add('show');

    // Hilang otomatis dalam 3 detik
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

function eksekusiPilihan(unit) {
    const lbKg = document.getElementById('lb-kg');
    const lbBiji = document.getElementById('lb-biji');

    // 1. Reset semua label ke putih
    [lbKg, lbBiji].forEach(label => {
        label.classList.remove('warna-hijau');
    });

    // 2. Tambahkan warna hijau ke kapsul yang dipilih
    if (unit === 'kg') {
        lbKg.classList.add('warna-hijau');
    } else {
        lbBiji.classList.add('warna-hijau');
    }

    // 3. Update fungsi WA
    if (typeof updateWAUnits === "function") {
        updateWAUnits(unit);
    }
}