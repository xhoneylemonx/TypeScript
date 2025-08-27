type Member = {
  nameTH: string;
  nameEN: string;
  heightCm: number;
  age: number;
};

const BUS_MEMBERS: Member[] = [ 

{ nameTH: "อลัน พศวีร์ ศรีอรุโณทัย", nameEN: "Alan", heightCm: 185, age: 23 }, 
{ nameTH: "มาร์ค กฤษณ์ กัญจนาทิพย์", nameEN: "Marckris", heightCm: 172, age: 22 }, 
{ nameTH: "ขุนพล ปองพล ปัญญามิตร", nameEN: "Khunpol", heightCm: 179, age: 22 }, 
{ nameTH: "ฮาร์ท ชุติวัฒน์ จันเคน", nameEN: "Heart", heightCm: 174, age: 22 }, 
{ nameTH: "จินวุค คิม", nameEN: "Jinwook", heightCm: 178, age: 21 }, 
{ nameTH: "ไทย ชญานนท์ ภาคฐิน", nameEN: "Thai", heightCm: 178, age: 20 }, 
{ nameTH: "เน็กซ์ ณัฐกิตติ์ แช่มดารา", nameEN: "Nex", heightCm: 180, age: 20 }, 
{ nameTH: "ภู ธัชชัย ลิ้มปัญญากุล", nameEN: "Phu", heightCm: 180, age: 20 }, 
{ nameTH: "คอปเปอร์ เดชาวัต พรเดชาพิพัฒ", nameEN: "Copper", heightCm: 173, age: 19 }, 
{ nameTH: "เอเอ อชิรกรณ์ สุวิทยะเสถียร", nameEN: "AA", heightCm: 178, age: 19 }, 
{ nameTH: "จั๋ง ธีร์ บุญเสริมสุวงศ์", nameEN: "Jungt", heightCm: 173, age: 19 }, 
{ nameTH: "ภีม วสุพล พรพนานุรักษ์", nameEN: "Peem", heightCm: 187, age: 19 }]; 

function pushMember(member: Member): void {
  BUS_MEMBERS.push(member);
}

function findByName(nameEN: string): Member | undefined {
  const name_trim = nameEN.trim();
  const name_lower = name_trim.toLowerCase();
  return BUS_MEMBERS.find(m => m.nameEN.toLowerCase() === name_lower);
}

function findByAge(age: number): Member[] {
  return BUS_MEMBERS.filter(m => m.age === age);
}

function replyToMember(nameEN: string): void {
  const member = findByName(nameEN);
  if (member) {
    console.log(`สวัสดีคุณ ${member.nameTH} (${member.nameEN})! ยินดีที่ได้รู้จักครับ`);
  } else {
    console.log(`ขออภัย ไม่พบสมาชิกชื่อ ${nameEN}`);
  }
}

function listAllMembers(): void {
  console.log("สมาชิกทั้งหมด:");
  BUS_MEMBERS.forEach((m: Member) => {
    console.log(`- ${m.nameTH} (${m.nameEN}), สูง ${m.heightCm} ซม., อายุ ${m.age} ปี`);
  });
}

function findTallestMember(): Member | undefined {
  if (BUS_MEMBERS.length === 0) return undefined;
  return BUS_MEMBERS.reduce((max, current) =>
    current.heightCm > max.heightCm ? current : max
  );
}

function filterYoungMembers(): Member[] {
  return BUS_MEMBERS.filter(m => m.age < 20);
}

listAllMembers();

pushMember({
  nameTH: "อรรถวิทย์",
  nameEN: "Attawit",
  heightCm: 160,
  age: 47
});

replyToMember("Alan");
replyToMember("Peach");
replyToMember("Joe");

const membersAge20 = findByAge(20);
console.log("สมาชิกที่มีอายุ 20 ปี:");
membersAge20.forEach((m: Member) => {
  console.log(`- ${m.nameTH} (${m.nameEN}), สูง ${m.heightCm} ซม., อายุ ${m.age} ปี`);
});

const tallest = findTallestMember();
if (tallest) {
  console.log(`สมาชิกที่สูงที่สุดคือ ${tallest.nameTH} (${tallest.nameEN}) สูง ${tallest.heightCm} ซม.`);
}

const youngMembers = filterYoungMembers();
console.log("สมาชิกที่อายุน้อยกว่า 20 ปี:");
youngMembers.forEach((m: Member) => {
  console.log(`- ${m.nameTH} (${m.nameEN}), อายุ ${m.age} ปี`);
});

function removeMember(nameEN: string): boolean {
  const index = BUS_MEMBERS.findIndex(m => m.nameEN.toLowerCase() === nameEN.trim().toLowerCase());
  if (index !== -1) {
    BUS_MEMBERS.splice(index, 1);
    console.log(`ลบสมาชิกชื่อ ${nameEN} เรียบร้อยแล้ว`);
    return true;
  } else {
    console.log(`ไม่พบสมาชิกชื่อ ${nameEN} ที่จะลบ`);
    return false;
  }
}