document.getElementById("btn").addEventListener("click", async () => {
    const url = "https://restcountries.com/v3.1/name/Canada";

    try {
        const response = await fetch(url);
        
        document.getElementById("result").textContent =
            "Status: " + response.status;

        const data = await response.json();
        console.log(data);

        // Show specific information
        document.getElementById("result").textContent +=
            "\n\nNom: " + data[0].name.common +
            "\nCapitale: " + data[0].capital[0] +
            "\nRégion: " + data[0].region +
            "\nSymbole du drapeau (emoji): " + data[0].flag;

    } catch (error) {
        document.getElementById("result").textContent =
            "Erreur: " + error;
    }
});