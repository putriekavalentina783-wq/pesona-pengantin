
console.log("Selamat datang di Pesona Pengantin Indonesia!");

const tombol = document.querySelector(".btn");

tombol.addEventListener("click", function () {
    console.log("Pengunjung ingin menjelajahi ragam adat pengantin.");
});

document.addEventListener("DOMContentLoaded", () => {

    const btn = document.getElementById("themeToggle");

    // cek tema tersimpan
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");

        if(btn){
            btn.innerHTML = "☀️";
        }
    }

    if(btn){
        btn.addEventListener("click", () => {

            document.body.classList.toggle("dark-mode");

            if(document.body.classList.contains("dark-mode")){
                localStorage.setItem("theme","dark");
                btn.innerHTML = "☀️";
            }else{
                localStorage.setItem("theme","light");
                btn.innerHTML = "🌙";
            }

        });
    }

});