export async function fetchFlags() {
  try {
    // ✅ On précise qu'on veut uniquement "name" et "flags"
    const response = await fetch("https://restcountries.com/v3.1/all?fields=name,flags");
    
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const data = await response.json();

    // ✅ On s'assure que c'est bien un tableau
    if (!Array.isArray(data)) {
      console.error("Réponse inattendue :", data);
      return [];
    }

    // ✅ On simplifie les données pour l'appli
    return data.map(country => ({
      name: country.name.common,
      flag: country.flags?.png,
    }));
  } catch (err) {
    console.error("Erreur de chargement des drapeaux :", err);
    return [];
  }
}
