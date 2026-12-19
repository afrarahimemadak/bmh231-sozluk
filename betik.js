const durumYazisi = document.querySelector("#durum");
const kartAlani = document.querySelector("#kartlar");
const aramaKutusu = document.querySelector("#arama");

let kavramlar = [];
let seciliHafta = "hepsi";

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

        // Örneği göster/gizle düğmesi
        const ornekDugme = document.createElement("button");
        ornekDugme.type = "button";
        ornekDugme.className = "ornek-dugme";
        ornekDugme.textContent = "Örneği göster";

        ornek.classList.add("gizli");

        ornekDugme.addEventListener("click", function () {
            ornek.classList.toggle("gizli");

            if (ornek.classList.contains("gizli")) {
                ornekDugme.textContent = "Örneği göster";
            } else {
                ornekDugme.textContent = "Örneği gizle";
            }
        });

        kart.append(etiket, tanim, ornekDugme, ornek);
        kartAlani.append(kart);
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

        listeyiGuncelle();

    } catch (hata) {
        durumYazisi.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
        console.log(hata.message);
    }
}

function listeyiGuncelle() {
    const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function (kavram) {
        const metinUyar = kavram.terim.toLocaleLowerCase("tr").includes(aranan)
            || kavram.tanim.toLocaleLowerCase("tr").includes(aranan);

        const haftaUyar = (seciliHafta === "hepsi")
            || (String(kavram.hafta) === seciliHafta);

        return metinUyar && haftaUyar;
    });

    kartlariCiz(sonuc);

    if (sonuc.length === 0) {
        durumYazisi.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durumYazisi.textContent = sonuc.length + " kavram gösteriliyor.";
    }
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

// Hafta düğmeleri
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmeleri button");

for (const dugme of haftaDugmeleri) {
    dugme.addEventListener("click", function () {
        const metin = dugme.textContent;

        if (metin === "Tümü") {
            seciliHafta = "hepsi";
        } else {
            seciliHafta = metin.replace("Hafta ", "");
        }

        for (const d of haftaDugmeleri) {
            d.classList.remove("aktif");
        }

        dugme.classList.add("aktif");

        listeyiGuncelle();
    });
}

kavramlariYukle();
