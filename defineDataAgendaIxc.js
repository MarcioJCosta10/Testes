let dataInstalacao = "(Quarta) - 9/Maio";


let date = dataInstalacao.split("- ")[1];
let day = date.substring(0, 2);
let month = date.substring(3);
let initDay = date.substring(0, 1);
let verifyDay = day.substring(1, 2);
if (verifyDay == "/") {
    day = `0${day}`
    month = date.substring(2)
}
day = day.substring(0,2)
month = formataMes(month);
let year = new Date();
year = year.getFullYear();
let dateAgend = `${year}-${month}-${day}`;
console.log(dateAgend)


function formataMes(months) {
  if (months == "Janeiro") return (months = "01");
  if (months == "Fevereiro") return (months = "02");
  if (months == "Março") return (months = "03");
  if (months == "Abril") return (months = "04");
  if (months == "Maio") return (months = "05");
  if (months == "Junho") return (months = "06");
  if (months == "Julho") return (months = "07");
  if (months == "Agosto") return (months = "08");
  if (months == "Setembro") return (months = "09");
  if (months == "Outubro") return (months = "10");
  if (months == "Novembro") return (months = "11");
  if (months == "Dezembro") return (months = "12");
}
