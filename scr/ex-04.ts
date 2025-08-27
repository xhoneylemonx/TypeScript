type User = {
  name: string;
  age: number;
};

function filterAdults(users: User[]): User[] {
  return users.filter(user => user.age >= 18);
}

const users: User[] = [
  { name: "Nok", age: 17 },
  { name: "Bank", age: 22 },
  { name: "Mild", age: 15 },
  { name: "Fah", age: 19 }
];

const adults = filterAdults(users);
console.log("ผู้ใหญ่ที่กรองได้:", adults);