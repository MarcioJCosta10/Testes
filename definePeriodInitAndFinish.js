function defineFinishPeriodPay2(payDay) {
    if (payDay == "25") {
        let date = new Date()
            date.setDate(payDay)
            date.setMonth(date.getMonth() + 1)
        let day = date.getDate()
        let month = date.getMonth() + 1
        if (month != 10 || month != 11 || month != 12) {
            month = `0${month}`;
        }
        let year = date.getFullYear()
        let dateFormat =`${year}-${month}-${day}`  
        return dateFormat;
    }
    if (payDay == "10") {
        let date = new Date()
        date.setDate(payDay)
        date.setMonth(date.getMonth() + 1)
        let day = date.getDate()
        let month = date.getMonth() + 1
        if (month != 10 || month != 11 || month != 12) {
            month = `0${month}`;
        }
        let year = date.getFullYear()
        let dateFormat =`${year}-${month}-${day}`       
        return dateFormat;
    }
}
let dateDue = "10"
let res = defineFinishPeriodPay2(dateDue)
console.log(res);

function defineInitPeriodPay2(payDay) {
    if (payDay == "25") {
        let date = new Date()
            date.setDate(payDay)
        let day = date.getDate()
        let month = date.getMonth() + 1
        if (month != 10 || month != 11 || month != 12) {
            month = `0${month}`;
        }
        let year = date.getFullYear()
        let dateFormat =`${year}-${month}-${day}`  
        return dateFormat;
    }
    if (payDay == "10") {
        let date = new Date()
        date.setDate(payDay)
        let day = date.getDate()
        let month = date.getMonth() + 1
        if (month != 10 || month != 11 || month != 12) {
            month = `0${month}`;
        }
        let year = date.getFullYear()
        let dateFormat =`${year}-${month}-${day}`       
        return dateFormat;
    }
}

let dateDue2 = "10"
let res2 = defineInitPeriodPay2(dateDue2)
console.log(res2);