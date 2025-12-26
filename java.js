
let countriesData = [];

// Sayfa açılınca veri çek
window.addEventListener("DOMContentLoaded", fetchCountries);

// API'den verileri çekme
async function fetchCountries(){
    document.getElementById("status").textContent = "Yükleniyor...";

    try{
        const res = await fetch(API_URL);
        const API_URL = "https://restcountries.com/v3.1/name/turkey";
        countriesData = await res.json();

        document.getElementById("status").textContent = "";
        renderCards(countriesData);
    }
    catch(err){
        document.getElementById("status").textContent = "Veri alınamadı ❗";
        console.log("HATA:", err);
    }
}

// Ülke kartlarını ekrana basma
function renderCards(list){
    const area = document.getElementById("card-list");
    area.innerHTML = "";

    list.forEach(country=>{
        const card = document.createElement("div");
        card.className="card";
        card.innerHTML = `
            <img src="${country.flags.png}">
            <h3>${country.name.common}</h3>
            <p>Nüfus: ${country.population.toLocaleString()}</p>
            <button onclick="showDetail('${country.name.common}')">Detay</button>
        `;
        area.appendChild(card);
    });
}

// Detay alanı
window.showDetail = function(name){
    const country = countriesData.find(x => x.name.common === name);

    const area = document.getElementById("detail");
    area.style.display="block";
    area.innerHTML = `
        <h2>${country.name.common}</h2>
        <img src="${country.flags.png}" width="200">
        <p><b>Başkent:</b> ${country.capital ? country.capital[0] : "Yok"}</p>
        <p><b>Bölge:</b> ${country.region}</p>
        <p><b>Nüfus:</b> ${country.population.toLocaleString()}</p>
    `;
}

// Arama
document.getElementById("searchBtn").addEventListener("click", ()=>{
    let val = document.getElementById("searchInput").value.toLowerCase();

    if(val==="") return renderCards(countriesData);

    const filtered = countriesData.filter(c =>
        c.name.common.toLowerCase().includes(val)
    );

    renderCards(filtered);
});