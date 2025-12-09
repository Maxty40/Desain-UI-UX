function tampilGambar()
{
    let pilihHewan = document.getElementById("hewanSelect").value;
    let preview = document.getElementById("preview");

    const gambar =
    {
        Bison : "images/Bison.jpg",
        Banteng : "images/Banteng.jpg",
        Kerbau : "images/Kerbau.png",
        Sapi : "images/Sapi.jpg",
        Yak : "images/Yak.jpg",
        Kambing : "images/Kambing.jpg",
        Domba : "images/Domba.png"
    };
    if (pilihHewan == "")
    {
        preview.style.display = "none";
        return;
    }
    else
    {
        preview.src = gambar[pilihHewan];
        preview.style.display = "block";
        alert("Ini adalah Gambar " + [pilihHewan]);
    }
}