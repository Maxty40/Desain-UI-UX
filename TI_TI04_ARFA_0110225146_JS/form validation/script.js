document.getElementById("formTiket").addEventListener("submit", function(e)
{
    e.preventDefault();
    const nama = document.getElementById("nama").value
    const email = document.getElementById("email").value
    const jam = document.getElementById("jam").value
    const tujuan = document.getElementById("tujuan").value
    const tiket = document.getElementById("tiket").value

    document.getElementById("errNama").textContent = "";
    document.getElementById("errEmail").textContent = "";
    document.getElementById("errJam").textContent = "";
    document.getElementById("errTujuan").textContent = "";
    document.getElementById("errTiket").textContent = "";

    let valid = true;

    if (nama.trim() ==="")
    {
        document.getElementById("errNama").textContent = "Nama harus diisi";
        valid = false;
    }
    else if (nama.length > 30)
    {
        document.getElementById("errNama").textContent = "Maksimal 30 Karakter";
        valid = false;
    }
    let emailUbah = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() ==="")
    {
        document.getElementById("errEmail").textContent = "Email harus diisi";
        valid = false;
    }
    else if (!emailUbah.test(email))
    {
        document.getElementById("errEmail").textContent = "Format Email Tidak Valid";
        valid = false;
    }
    let jamUbah = /^([01][0-9]|2[0-3])\.[0-5][0-9]$/;
    if (jam.trim() === "")
    {
        document.getElementById("errJam").textContent = "Masukkan Jam";
        valid = false;
    }
    else if (!jamUbah.test(jam))
    {
        document.getElementById("errJam").textContent = "Format Jam Salah dan Gunakan Titik";
        valid = false;
    }
    if (tujuan.trim() === "")
    {
        document.getElementById("errTujuan").textContent = "Tujuan Harus Diisi";
        valid = false;
    }
    if (tiket.trim() === "")
    {
        document.getElementById("errTiket").textContent = "Masukkan Jumlah Tiket";
        valid = false;
    }
    else if (tiket < 1 || tiket > 10)
    {
        document.getElementById("errTiket").textContent = "Jumlah Minimal 1 dan Maksimal 10";
        valid = false;
    }

    if (valid == true)
    {
        let TampilHasil = document.getElementById("hasilTampil");
        TampilHasil.style.display = "block";

        TampilHasil.innerHTML = `
        <h3>Data Pelanggan</h3>
        <p>Nama : ${nama}</p>
        <p>Email : ${email}</p>
        <p>Jam Keberangkatan : ${jam}</p>
        <p>Tujuan : ${tujuan}</p>
        <p>Jumlah Tiket : ${tiket}</p>`
        ;
    }
});
