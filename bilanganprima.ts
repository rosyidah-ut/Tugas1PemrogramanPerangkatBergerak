function isPrime(num: number): boolean {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  
  return true;
}

function findPrimes(limit: number): number[] {
  const primes: number[] = [];
  
  for (let i = 2; i <= limit; i++) {
    if (isPrime(i)) {
      primes.push(i);
    }
  }
  
  return primes;
}

// Main program
const nim = "053931808";
const lastTwoDigits = parseInt(nim.slice(-2));
const limit = lastTwoDigits + 10;

console.log("=== Program Bilangan Prima ===");
console.log(`NIM: ${nim}`);
console.log(`2 digit terakhir: ${lastTwoDigits.toString().padStart(2, '0')}`);
console.log(`Batas akhir: ${lastTwoDigits} + 10 = ${limit}`);
console.log("\nBilangan Prima dari 1 sampai", limit + ":");

const primeNumbers = findPrimes(limit);
console.log(primeNumbers.join(", "));

console.log(`\nTotal: ${primeNumbers.length} bilangan prima`);