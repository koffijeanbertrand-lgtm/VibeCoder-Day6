document.getElementById("btn").addEventListener("click", async () => {
    const url = "https://restcountries.com/v3.1/name/Côte d'Ivoire";

    try {
        const response = await fetch(url);
        
        document.getElementById("result").textContent =
            "Status: " + response.status;

        const data = await response.json();
        console.log(data);

        // Show specific information
        document.getElementById("result").textContent +=
            "\n\nNom: " + data[0].name.common +
            "\nContinent: " + data[0].continents[0] +
            "\nPopulation: " + data[0].population;

    } catch (error) {
        document.getElementById("result").textContent =
            "Erreur: " + error;
    }
});