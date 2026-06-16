// Mengambil elemen HTML
const button = document.getElementById("btnData");
const postList = document.getElementById("produkBody");
const loading = document.getElementById("loading");

// Apabila butang ditekan, panggil fungsi getPosts
button.addEventListener("click", getPosts);

// Fungsi untuk mendapatkan data daripada API
function getPosts() {

    // Paparkan mesej loading
    loading.innerHTML = "Sedang memuatkan data...";
    postList.innerHTML = "";

    // Permintaan GET ke API
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => {

            // Semak maklumat response di Console
            console.log("Response:", response);

            // Jika berlaku ralat
            if (!response.ok) {
                throw new Error("Gagal mendapatkan data daripada API.");
            }

            // Tukarkan kepada format JSON
            return response.json();
        })

        .then(data => {

            // Paparkan struktur data di Console
            console.log("Data API:", data);

            // Padam mesej loading
            loading.innerHTML = "";

            // Paparkan setiap pos
            data.forEach(post => {

                postList.innerHTML += `
                    <div class="user-card">
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                    </div>
                `;
            });

        })

        .catch(error => {

            // Paparkan ralat di Console
            console.error(error);

            loading.innerHTML = "";

            // Paparkan mesej ralat kepada pengguna
            postList.innerHTML = `
                <p class="error">
                    Gagal mendapatkan data. Sila cuba lagi.
                </p>
            `;
        });
}

