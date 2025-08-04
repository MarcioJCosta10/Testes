let instructionPay;
let date1 = new Date();
console.log(date1);
let date2 = new Date("2023-03-04");
console.log(date2);
let statusPay = date2 < date1;
let diffDays = date2 - date1;
diffDays = (diffDays / 1000 / 60 / 60 / 24+1).toFixed();

if (statusPay == true) {
  instructionPay = "🔴 vencido: ";
}
if (statusPay == false) {
  if (diffDays <= 2) {
    instructionPay = "🟡 vence em: ";
  } else if (diffDays > 2) {
    instructionPay = "🟢 vencimento em: ";
  }
}
console.log(diffDays);
console.log(statusPay);
console.log(instructionPay);
