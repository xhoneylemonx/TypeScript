const students: string[] = ["พศวีร์", "มาร์คคริส", "ขุนพล", "ชุติวัฒน์",  
"คิมจินวุค", "ชญานนท์", "ณัฐกิตติ์", "ภูธัชชัย", 
"เดชาวัต", "อชิรกรณ์", "จั๋งธีร์", "ภีมวสุ" 

]; 

function listWithForEach(names: string[]): void {
  names.forEach((n) => {
    console.log("Student:", n);
  });
}

function listWithMap(names: string[]): void {
  const labeled = names.map((n) => `Student: ${n}`);
  labeled.forEach((label) => console.log(label));
}

listWithForEach(students);
console.log("Total Students:", students.length);

console.log("\n--- Using map ---");
listWithMap(students);