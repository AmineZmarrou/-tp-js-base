async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data); // affiche un tableau d’objets,
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}
getUsers();
