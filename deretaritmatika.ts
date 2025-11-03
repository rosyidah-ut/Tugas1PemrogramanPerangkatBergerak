
const NIM: string = "053931808";

// Mengambil 2 digit terakhir sebagai angka awal
const angkaAwal: number = parseInt(NIM.slice(-2));

// Mengambil digit ke-3 dari belakang, kemudian +1 sebagai beda
const digitKetiga: number = parseInt(NIM.charAt(NIM.length - 3));
const beda: number = digitKetiga + 1;

// Fungsi untuk menghasilkan deret aritmatika
function deretAritmatika(a: number, b: number, n: number): number[] {
  const deret: number[] = [];
  for (let i = 0; i < n; i++) {
    deret.push(a + (b * i));
  }
  return deret;
}

// Menghasilkan 10 angka pertama
const jumlahSuku: number = 10;
const hasil: number[] = deretAritmatika(angkaAwal, beda, jumlahSuku);

// Menampilkan hasil
console.log("=== DERET ARITMATIKA ===");
console.log(`NIM: ${NIM}`);
console.log(`Angka Awal (a): ${angkaAwal}`);
console.log(`Digit ke-3 dari belakang: ${digitKetiga}`);
console.log(`Beda (b): ${digitKetiga} + 1 = ${beda}`);
console.log(`\n10 Suku Pertama:`);

hasil.forEach((nilai, index) => {
  console.log(`Suku ke-${index + 1}: ${nilai}`);
});

console.log(`\nDeret: ${hasil.join(", ")}`);

// Rumus suku ke-n: Un = a + (n-1) * b
console.log(`\nRumus: Un = ${angkaAwal} + (n-1) × ${beda}`);