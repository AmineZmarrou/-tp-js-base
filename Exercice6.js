const nums = [1, 2, 3, 4, 5];
// Multiplie chaque nombre par 2
console.log(nums.map((n) => n * 2)); // Multiple *2
// Garde seulement les nombres pairs
console.log(nums.filter((n) => n % 2 === 0)); // filter par pair
// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0)); // somme

// Exercice 7
console.log(nums.find((n) => n > 3)); // la premier found
console.log(nums.some((n) => n < 0)); // en mois 1 verifie la condition
console.log(nums.every((n) => n > 0)); // tout doit verifie la condition
