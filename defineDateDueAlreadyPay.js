// define date new due date
let dateDue = "2023-03-25"
let dayDateDue = dateDue.substring(8);
dayDateDue = parseInt(dayDateDue);
dayDateDue = dayDateDue.toString()
let monthDateDue = dateDue.substring(5, 7);
let yearDateDue = dateDue.substring(0, 4);
monthDateDue = parseInt(monthDateDue);
monthDateDue = monthDateDue.toString();
if (monthDateDue.length == 1) {
    monthDateDue = `0${monthDateDue}`;
}
if (monthDateDue == "13") {
    monthDateDue = "01";
    yearDateDue = parseInt(yearDateDue) + 1;
    yearDateDue = yearDateDue.toString();
}


//verify if due date is weekend and format
let dateDueVerify = `${yearDateDue}/${monthDateDue}/${dayDateDue}`;
console.log(dateDueVerify);
let verifyDate = new Date(dateDueVerify);
let dayVerifyDate = verifyDate.getDay();
if (dayVerifyDate == "6") {
    dayDateDue = parseInt(dayDateDue) + 2;
    dayDateDue = dayDateDue.toString();
}
if (dayVerifyDate == "0") {
    dayDateDue = parseInt(dayDateDue) + 1;
    dayDateDue = dayDateDue.toString();
}
dateDue = `${dayDateDue}/${monthDateDue}/${yearDateDue}`;
console.log(dateDue);