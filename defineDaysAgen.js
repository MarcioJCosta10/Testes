let responseConsultaWeek = {
  "25-10": {
    Disponibilidade: false,
    Data: "2022-10-25",
    "Dia Semana": 2,
    Title: "25/Outubro",
  },
  "27-10": {
    Disponibilidade: true,
    Data: "2022-10-27",
    "Dia Semana": 4,
    Title: "27/Outubro",
  },
  "28-10": {
    Disponibilidade: true,
    Data: "2022-10-28",
    "Dia Semana": 5,
    Title: "28/Outubro",
  },
  "29-10": {
    Disponibilidade: false,
    Data: "2022-10-29",
    "Dia Semana": 6,
    Title: "29/Outubro",
  },
  "01-11": {
    Disponibilidade: true,
    Data: "2022-11-01",
    "Dia Semana": 2,
    Title: "01/Novembro",
  },
  "05-11": {
    Disponibilidade: false,
    Data: "2022-11-05",
    "Dia Semana": 6,
    Title: "05/Novembro",
  },
  "12-11": {
    Disponibilidade: true,
    Data: "2022-11-12",
    "Dia Semana": 6,
    Title: "12/Novembro",
  },
  "19-11": {
    Disponibilidade: true,
    Data: "2022-11-19",
    "Dia Semana": 6,
    Title: "19/Novembro",
  },
  "22-11": {
    Disponibilidade: true,
    Data: "2022-11-22",
    "Dia Semana": 2,
    Title: "22/Novembro",
  },
  "30-10": {
    Disponibilidade: false,
    Data: "2022-10-30",
    "Dia Semana": 0,
    Title: "30/Outubro",
  },
  "31-10": {
    Disponibilidade: true,
    Data: "2022-10-31",
    "Dia Semana": 1,
    Title: "31/Outubro",
  },
  "03-11": {
    Disponibilidade: true,
    Data: "2022-11-03",
    "Dia Semana": 4,
    Title: "03/Novembro",
  },
  "04-11": {
    Disponibilidade: true,
    Data: "2022-11-04",
    "Dia Semana": 5,
    Title: "04/Novembro",
  },
  "06-11": {
    Disponibilidade: false,
    Data: "2022-11-06",
    "Dia Semana": 0,
    Title: "06/Novembro",
  },
  "07-11": {
    Disponibilidade: true,
    Data: "2022-11-07",
    "Dia Semana": 1,
    Title: "07/Novembro",
  },
  "08-11": {
    Disponibilidade: true,
    Data: "2022-11-08",
    "Dia Semana": 2,
    Title: "08/Novembro",
  },
  "09-11": {
    Disponibilidade: true,
    Data: "2022-11-09",
    "Dia Semana": 3,
    Title: "09/Novembro",
  },
  "10-11": {
    Disponibilidade: true,
    Data: "2022-11-10",
    "Dia Semana": 4,
    Title: "10/Novembro",
  },
  "11-11": {
    Disponibilidade: true,
    Data: "2022-11-11",
    "Dia Semana": 5,
    Title: "11/Novembro",
  },
  "13-11": {
    Disponibilidade: false,
    Data: "2022-11-13",
    "Dia Semana": 0,
    Title: "13/Novembro",
  },
  "14-11": {
    Disponibilidade: true,
    Data: "2022-11-14",
    "Dia Semana": 1,
    Title: "14/Novembro",
  },
  "16-11": {
    Disponibilidade: true,
    Data: "2022-11-16",
    "Dia Semana": 3,
    Title: "16/Novembro",
  },
  "17-11": {
    Disponibilidade: true,
    Data: "2022-11-17",
    "Dia Semana": 4,
    Title: "17/Novembro",
  },
  "18-11": {
    Disponibilidade: true,
    Data: "2022-11-18",
    "Dia Semana": 5,
    Title: "18/Novembro",
  },
  "20-11": {
    Disponibilidade: false,
    Data: "2022-11-20",
    "Dia Semana": 0,
    Title: "20/Novembro",
  },
  "21-11": {
    Disponibilidade: true,
    Data: "2022-11-21",
    "Dia Semana": 1,
    Title: "21/Novembro",
  },
  "23-11": {
    Disponibilidade: true,
    Data: "2022-11-23",
    "Dia Semana": 3,
    Title: "23/Novembro",
  },
  "24-11": {
    Disponibilidade: true,
    Data: "2022-11-24",
    "Dia Semana": 4,
    Title: "24/Novembro",
  },
  "25-11": {
    Disponibilidade: true,
    Data: "2022-11-25",
    "Dia Semana": 5,
    Title: "25/Novembro",
  },
  "26-11": {
    Disponibilidade: true,
    Data: "2022-11-26",
    "Dia Semana": 6,
    Title: "26/Novembro",
  },
  "27-11": {
    Disponibilidade: false,
    Data: "2022-11-27",
    "Dia Semana": 0,
    Title: "27/Novembro",
  },
  "28-11": {
    Disponibilidade: true,
    Data: "2022-11-28",
    "Dia Semana": 1,
    Title: "28/Novembro",
  },
  "29-11": {
    Disponibilidade: true,
    Data: "2022-11-29",
    "Dia Semana": 2,
    Title: "29/Novembro",
  },
  "30-11": {
    Disponibilidade: true,
    Data: "2022-11-30",
    "Dia Semana": 3,
    Title: "30/Novembro",
  },
  "01-12": {
    Disponibilidade: true,
    Data: "2022-12-01",
    "Dia Semana": 4,
    Title: "01/Dezembro",
  },
  "02-12": {
    Disponibilidade: true,
    Data: "2022-12-02",
    "Dia Semana": 5,
    Title: "02/Dezembro",
  },
};

const responseWeek = responseConsultaWeek;
let message = {
  recipient_type: "individual",
  type: "interactive",
  interactive: {
    type: "list",
    body: {
      text: "🤖 Datas disponiveis para instalação.",
    },
    action: {
      button: "Escolha uma data",
      sections: [
        {
          title: "Durante a semana",
          rows: [],
        },
        {
          title: "Finais de semana",
          rows: [],
        },
      ],
    },
  },
};
const dataIXC = [];

let count = 1;
const responseObj = Object.keys(responseWeek);

for (let item = 0; item < responseObj.length; item++) {
  if (
    responseWeek[responseObj[item]]["Dia Semana"] != 6 &&
    responseWeek[responseObj[item]]["Dia Semana"] != 0 &&
    responseWeek[responseObj[item]]["Disponibilidade"] == true
  ) {
    // Mensagem Dinamica
    message.interactive.action.sections[0].rows.push({
      id: `ID 1.${count++}`,
      title: responseWeek[responseObj[item]]["Title"],
      description: `${formataDia(
        responseWeek[responseObj[item]]["Dia Semana"]
      )}`,
    });
    dataIXC.push({
      datas: responseWeek[responseObj[item]]["Title"],
      dataAgenda: responseWeek[responseObj[item]]["Data"],
    });

    if (message.interactive.action.sections[0].rows.length >= 4) break;
  }
}

count = 1;


for (let item = 0; item < responseObj.length; item++) {
  // Mensagem Final de Semana
  if (
    responseWeek[responseObj[item]]["Dia Semana"] == 6 &&
    responseWeek[responseObj[item]]["Disponibilidade"] == true
  ) {
    message.interactive.action.sections[1].rows.push({
      id: `ID 2.${count}`,
      title: responseWeek[responseObj[item]]["Title"],
      description: `${formataDia(
        responseWeek[responseObj[item]]["Dia Semana"]
      )}`,
    });
    dataIXC.push({
      datas: responseWeek[responseObj[item]]["Title"],
      dataAgenda: responseWeek[responseObj[item]]["Data"],
    });
    count++;
    if (message.interactive.action.sections[1].rows.length >= 4) break;
  }
}

console.log({
  message,
  dataIXC,
});

function formataDia(dia) {
  if (dia == 1) return (dia = "Segunda-feira");
  if (dia == 2) return (dia = "Terça-feira");
  if (dia == 3) return (dia = "Quarta-feira");
  if (dia == 4) return (dia = "Quinta-feira");
  if (dia == 5) return (dia = "Sexta-feira");
  if (dia == 6) return (dia = "Sábado");
  if (dia == 0) return (dia = "Domingo");
}
