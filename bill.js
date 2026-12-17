// რესტორნის ანგარიშის განაწილება       
const billText = "317";
const friends = 6;
const wallet = 400;

//string_ის გადაქცევა number_ად
const bill = Number(billText);

const remainder = bill % friends;
const share = (bill - remainder) / friends;

//მეგობრების რაოდენობა ლუწია თუ კენტი
const isEven = friends % 2 === 0;
 
// შედარება მკაცრი ტოლობით ===
const strictEquality = wallet === bill;

const enoughMoney = wallet >= share && bill > 0;
 
console.log("თითოეული მეგობრის მთელი წილი:", share);
console.log("მეგობრების რაოდენობა ლუწია:", isEven);
console.log("მკაცრი ტოლობა:", strictEquality);
console.log("გადახდა შესაძლებელია:", enoughMoney);
console.log("ნაშთი:", remainder);
console.log(Number("ten"));
// NaN_ს გამოიტანს, რადგან "ten" ტექსტია