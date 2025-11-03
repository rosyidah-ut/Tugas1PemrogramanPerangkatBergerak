function cetakSegitiga(nim: string): void {

  const digitTerakhir = parseInt(nim.charAt(nim.length - 1));
  const tinggiSegitiga = digitTerakhir;
  
  console.log(`NIM: ${nim}`);
  console.log(`Digit terakhir: ${digitTerakhir}`);
  console.log(`Tinggi segitiga: ${tinggiSegitiga}`);
  console.log('\nPola Segitiga:\n');
  
  for (let i = 1; i <= tinggiSegitiga; i++) {
    let baris = '';
    for (let j = 1; j <= i; j++) {
      baris += j;
      if (j < i) {
        baris += ' '; 
      }
    }
    console.log(baris);
  }
}


const nimMahasiswa = '053931808'; 
cetakSegitiga(nimMahasiswa);
