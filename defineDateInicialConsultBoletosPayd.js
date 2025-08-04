




let datePay = "25"
let result = run(datePay)
console.log(result);

function run(payDayContract) {
    let initiPerid = defineInitPeriodPay(payDayContract)
    return initiPerid
}

// deifne initial period pay
function defineInitPeriodPay(payDay) {
    if (payDay == "25") {
        let date = new Date();
        let monthInit = date.getMonth()+1;

        if (monthInit != 10 || monthInit != 11 || monthInit != 12) {
            monthInit = `0${monthInit}`;
        }
        let year = date.getFullYear();
        let dateInitFormat = `${year}-${monthInit}-${payDay}`;
        return dateInitFormat;
    }
    if (payDay == "10") {
        let date = new Date();
        let monthInit = date.getMonth()+1;

        if (monthInit != 10 || monthInit != 11 || monthInit != 12) {
            monthInit = `0${monthInit}`;
        }
        let year = date.getFullYear();
        let dateInitFormat = `${year}-${monthInit}-${payDay}`;
        return dateInitFormat;
    }
}
// define finish period pay
function defineFinishPeriodPay(payDay) {
    if (payDay == "25") {
        let date = new Date();
        let monthFin = date.getMonth() + 1;
        if (monthFin != 10 || monthFin != 11 || monthFin != 12) {
            monthFin = `0${monthFin}`;
        }
        let year = date.getFullYear();
        let dateFinishFormat = `${year}-${monthFin}-${payDay - 1}`;
        return dateFinishFormat;
    }
    if (payDay == "10") {
        let date = new Date();
        let monthFin = date.getMonth() + 1;
        if (monthFin != 10 || monthFin != 11 || monthFin != 12) {
            monthFin = `0${monthFin}`;
        }
        let year = date.getFullYear();
        let day = "09"
        let dateFinishFormat = `${year}-${monthFin}-${day}`;
        return dateFinishFormat;
    }
}