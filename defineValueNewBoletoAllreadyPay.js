
  //define values and descriprition plan current and newplan
  let valuePlanCurrentNewPlan = "R$ 79,99";//"{{valuePlanCurrent@newPlan}}";
  let valuePlanCurrentPlanCurrent = "50 Mb";//"{{valuePlanCurrent@planCurrent}}";

  //define date pay contract 25 or 10
  let payDayContracts = "25"//payDayContract;

  //set values products
  const serviceWatch = 39.9;
  const serviceUol = 9.9;

  //convert string boleto value old in float
  let valueOldBoleto = "R$ 79,90";//valueOldBoletoForProportional;
  valueOldBoleto = replaceAll(valueOldBoleto, ",", ".");
  valueOldBoleto = replaceAll(valueOldBoleto, "R$ ", "");
  valueOldBoleto = parseFloat(valueOldBoleto);

  //convert string boleto value new in float
  let valueNewPlan = "R$ 79,99";//valueBoletoForProportional;
  valueNewPlan = replaceAll(valueNewPlan, ",", ".");
  valueNewPlan = replaceAll(valueNewPlan, "R$ ", "");
  valueNewPlan = parseFloat(valueNewPlan);

  //define period pay
  let initPeriodPay = defineInitPeriodPay(payDayContracts);
  let finPeriodPay = defineFinishPeriodPay(payDayContracts);
  let dayInitPeriodPay = initPeriodPay.substring(8);
  let monthInitPeriodPay = initPeriodPay.substring(5, 7);
  let yearInitPeriodPay = initPeriodPay.substring(0, 4);
  let dayFinPeriodPay = finPeriodPay.substring(8);
  let monthFinPeriodPay = finPeriodPay.substring(5, 7);
  let yearFinPeriodPay = finPeriodPay.substring(0, 4);

  let formatInitPeriodPay = `${dayInitPeriodPay}/${monthInitPeriodPay}/${yearInitPeriodPay}`;
  let formatFinPeriodPay = `${dayFinPeriodPay}/${monthFinPeriodPay}/${yearFinPeriodPay}`;

  let datePay = defineDateDue(payDayContracts);
  let dayDatePayForDiff = datePay.substring(8);
  dayDatePayForDiff = parseInt(dayDatePayForDiff);
  dayDatePayForDiff = dayDatePayForDiff.toString();
  let monthDatePayForDiff = datePay.substring(5, 7);
  monthDatePayForDiff = parseInt(monthDatePayForDiff);
  monthDatePayForDiff = monthDatePayForDiff.toString();
  if (monthDatePayForDiff.length == "1") {
    monthDatePayForDiff = `0${monthDatePayForDiff}`;
  }
  let yearDatePayForDiff = datePay.substring(0, 4);
  let datePayForDiff = `${yearDatePayForDiff}-${monthDatePayForDiff}-${dayDatePayForDiff}`;

  // define lastdue with date due current
  let lastDueWhithCurretDatedue = defineLastDue(datePay);

  //define total days in month with function daysInMonth
  let dateCurrent = new Date(lastDueWhithCurretDatedue);
  let year = dateCurrent.getFullYear();
  let month = dateCurrent.getMonth() + 1; //28
  let totalDaysInMonth = daysInMonth(month, year);

  //calcule diff days with final date pay period
  let dateFinPeriodPay = finPeriodPay;
  let date1New = new Date(dateFinPeriodPay);
  let date2New = new Date();
  let diffDaysFinPeriodPay = date1New - date2New;
  diffDaysFinPeriodPay = (diffDaysFinPeriodPay / 1000 / 60 / 60 / 24 + 2).toFixed();

  //calcule value without products
  let valueWithNoSerice = valueNewPlan - serviceWatch - serviceUol;

  //calcule proporcional old plan
  let proportionalOldPlan = (valueOldBoleto / totalDaysInMonth) * diffDaysFinPeriodPay;

  //calcul proporcional new plan
  let proportionalNewPlan = (valueNewPlan / totalDaysInMonth) * diffDaysFinPeriodPay;

  // //calcule value increase in boleto
  // let valueIncrease = proportionalNewPlan - proportionalOldPlan;
  // valueIncrease = valueIncrease.toFixed(2);

  // //calcule value increase in boleto
  let daysUseOldPlan = "12"//"{{valuesOldBoleto@daysWouldUse}}";
  daysUseOldPlan = parseInt(daysUseOldPlan);
  let valor1 = (valueOldBoleto / totalDaysInMonth) * daysUseOldPlan;
  let valor2 = (valueNewPlan / totalDaysInMonth) * diffDaysFinPeriodPay;
  let valor3 = valor1 + valor2 - valueOldBoleto;
  let valueIncrease = valor3.toFixed(2);

  //calcule scm and sci new boleto
  let scmNewBoleto = (valueWithNoSerice * 0.6).toFixed(2);
  let sciNewBoleto = (valueWithNoSerice * 0.4).toFixed(2);

  //format text to ixc
  let serviceWatchComma = serviceWatch.toString();
  serviceWatchComma = replaceAll(serviceWatchComma, ".", ",");
  let serviceUolComma = serviceUol.toString();
  serviceUolComma = replaceAll(serviceUolComma, ".", ",");
  let scmNewBoletoComma = scmNewBoleto.toString();
  scmNewBoletoComma = replaceAll(scmNewBoletoComma, ".", ",");
  let sciNewBoletoComma = sciNewBoleto.toString();
  sciNewBoletoComma = replaceAll(sciNewBoletoComma, ".", ",");
  let valueIncreaseComma = valueIncrease.toString();
  valueIncreaseComma = replaceAll(valueIncreaseComma, ".", ",");
  let valueNewPlanComma = valueNewPlan.toString();
  valueNewPlanComma = replaceAll(valueNewPlanComma, ".", ",");

  // define date new due date
  let dateDue = finPeriodPay;
  let dayDateDue = dateDue.substring(8);
  dayDateDue = parseInt(dayDateDue) + 1;
  dayDateDue = dayDateDue.toString();
  let monthDateDue = dateDue.substring(5, 7);
  let yearDateDue = dateDue.substring(0, 4);
  monthDateDue = parseInt(monthDateDue) + 1;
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

  //define intial observation of the boleto
  let initDatePeriod = "09/03/2023";//"{{dateNowCancel}}";
  let dayPeriod = initDatePeriod.substring(0, 2);
  let monthPeriod = initDatePeriod.substring(3, 5);
  let yearPeriod = initDatePeriod.substring(6);
  initDatePeriod = `${dayPeriod}/${monthPeriod}/${yearPeriod}`;

  //define initial date obs
  let dateInit = initPeriodPay;
  let datePrintInit = new Date(dateInit);
  datePrintInit.setDate(datePrintInit.getDate() + 1);
  datePrintInit = new Date(datePrintInit);
  datePrintInit.setMonth(datePrintInit.getMonth() + 1);
  datePrintInit = new Date(datePrintInit);
  let dayDueInit = datePrintInit.getDate();
  let monthDueInit = datePrintInit.getMonth() + 1;
  if (monthDueInit != 10 && monthDueInit != 11 && monthDueInit != 12) {
    monthDueInit = `0${monthDueInit}`;
  }
  let yearDueInit = datePrintInit.getFullYear();
  let initPrint = `${dayDueInit}/${monthDueInit}/${yearDueInit}`;

  // define final date obs
  let finDate = finPeriodPay;
  let datePrintFinish = new Date(finDate);
  datePrintFinish.setDate(datePrintFinish.getDate() + 1);
  datePrintFinish = new Date(datePrintFinish);
  datePrintFinish.setMonth(datePrintFinish.getMonth() + 1);
  datePrintFinish = new Date(datePrintFinish);
  let dayDue = datePrintFinish.getDate();
  let monthDue = datePrintFinish.getMonth() + 1;
  if (monthDue != 10 && monthDue != 11 && monthDue != 12) {
    monthDue = `0${monthDue}`;
  }
  let yearDue = datePrintFinish.getFullYear();
  let finishPrint = `${dayDue}/${monthDue}/${yearDue}`;

  //define and format date yesterday
  let dateYesterday = "08/03/2023";//"{{datePreviousObs}}";
  let dayYesterday = dateYesterday.substring(0, 2);
  let monthYesterday = dateYesterday.substring(3, 5);
  let yearYesterday = dateYesterday.substring(6);
  let printDateYesterday = `${dayYesterday}/${monthYesterday}/${yearYesterday}`;

  //define observation to boleto
  let periodIncrease = `Acréscimo proporcional do plano ${valuePlanCurrentNewPlan} de ${initDatePeriod} ate ${formatFinPeriodPay}`;
  let obsPeriodIncrease = `Dif. ${valuePlanCurrentNewPlan} proporcional de ${initPrint} até ${finishPrint} + ${periodIncrease}`;
  return {
    formatFinPeriodPay,
    finPeriodPay,
    formatInitPeriodPay,
    initPeriodPay,
    date2New,
    date1New,
    datePay,
    diffDaysFinPeriodPay,
    valueWithNoSerice,
    serviceWatch,
    serviceWatchComma,
    serviceUol,
    serviceUolComma,
    scmNewBoleto,
    scmNewBoletoComma,
    sciNewBoleto,
    sciNewBoletoComma,
    valueIncrease,
    valueIncreaseComma,
    valueNewPlan,
    valueNewPlanComma,
    valueOldBoleto,
    totalDaysInMonth,
    dateDue,
    periodIncrease,
    obsPeriodIncrease,
  };


//define daysInMonth
function daysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}
//define replace all
function replaceAll(text, value, replacer) {
  while (text.includes(value)) {
    text = text.replace(value, replacer);
  }
  return text;
}
// deifne initial period pay
function defineInitPeriodPay(payDay) {
  if (payDay == "25") {
    let date = new Date();
    let monthInit = date.getMonth();

    if (monthInit != 10 || monthInit != 11 || monthInit != 12) {
      monthInit = `0${monthInit}`;
    }
    let year = date.getFullYear();
    let dateInitFormat = `${year}-${monthInit}-${payDay}`;
    return dateInitFormat;
  }
  if (payDay == "10") {
    let date = new Date();
    let monthInit = date.getMonth();

    if (monthInit != 10 || monthInit != 11 || monthInit != 12) {
      monthInit = `0${monthInit}`;
    }
    let year = date.getFullYear();
    let dateInitFormat = `${year}-${monthInit}-${payDay}`;
    return dateInitFormat;
  }
}
// deifne finish period pay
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
    let day = "09";
    let dateFinishFormat = `${year}-${monthFin}-${day}`;
    return dateFinishFormat;
  }
}
//define function to last due
function defineLastDue(date) {
  let day = date.substring(8);
  let year = date.substring(0, 4);
  let month = date.substring(5, 7);
  month = parseInt(month) - 1;
  month = month.toString();
  if (month != 10 || month != 11 || month != 12) {
    month = `0${month}`;
  }
  if (month == 0) {
    month = "12";
    year = parseInt(year) - 1;
    year = year.toString();
  }
  let definedDateLastDue = `${year}-${month}-${day}`;
  return definedDateLastDue;
}


// define dateDue
function defineDateDue(payDay) {
    if (payDay == "25") {
        let date = new Date();
        let monthFin = date.getMonth() + 1;
        if (monthFin != 10 || monthFin != 11 || monthFin != 12) {
            monthFin = `0${monthFin}`;
        }
        let year = date.getFullYear();
        let dateFinishFormat = `${year}-${monthFin}-${payDay}`;
        return dateFinishFormat;
    }
    if (payDay == "10") {
        let date = new Date();
        let monthFin = date.getMonth() + 1;
        if (monthFin != 10 || monthFin != 11 || monthFin != 12) {
            monthFin = `0${monthFin}`;
        }
        let year = date.getFullYear();
        let dateFinishFormat = `${year}-${monthFin}-${payDay}`;
        return dateFinishFormat;
    }
}
