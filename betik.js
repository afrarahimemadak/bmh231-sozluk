const durumYazisi = document.querySelector("#durum");
const kartAlani = document.querySelector("#kartlar");
const aramaKutusu = document.querySelector("#arama");

let kavramlar = [];

function kartlariCiz(liste) {
    kartAlani.textContent = "";

    for (const kavram of liste) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim + " ";

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;

        baslik.append(ingilizce);
        kart.append(baslik);

        const etiket = document.createElement("p");
        etiket.className = "etiket";
        etiket.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.className = "tanim";
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek";

        const kalin = document.createElement("strong");
        kalin.textContent = "Örnek: ";

        ornek.append(kalin, kavram.ornek);

        kart.append(etiket, tanim, ornek);
        kartAlani.append(kart);
    }
}

// Arama fonksiyonu
function listeyiGuncelle() {
    const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function (kavram) {
        return kavram.terim.toLocaleLowerCase("tr").includes(aranan)
            || kavram.tanim.toLocaleLowerCase("tr").includes(aranan);
    });

    kartlariCiz(sonuc);

    if (sonuc.length === 0) {
        durumYazisi.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durumYazisi.textContent = sonuc.length + " kavram gösteriliyor.";
    }
}

async function kavramlariYukle() {
    durumYazisi.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();

        kartlariCiz(kavramlar);

        durumYazisi.textContent = kavramlar.length + " kavram yüklendi.";

    } catch (hata) {
        durumYazisi.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
        console.log(hata.message);
    }
}

// Arama kutusunu dinle
aramaKutusu.addEventListener("input", listeyiGuncelle);

kavramlariYukle();
