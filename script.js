function updateClock() {
    const sekarang = new Date();

    // Jam, Menit, Detik
    document.getElementById('h').innerText =
        sekarang.getHours().toString().padStart(2, '0');

    document.getElementById('m').innerText =
        sekarang.getMinutes().toString().padStart(2, '0');

    document.getElementById('s').innerText =
        sekarang.getSeconds().toString().padStart(2, '0');

    // Tanggal Masehi
    const opsi = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    };

    document.getElementById('tgl-masehi').innerText =
        sekarang.toLocaleDateString('id-ID', opsi);

    document.getElementById('tgl-jawa').innerText = `Jeong Leean`;
}

// Update setiap detik
setInterval(updateClock, 1000);
updateClock();