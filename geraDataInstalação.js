let response = {
  data: {
    recipient_type: "individual",
    type: "interactive",
    interactive: {
      type: "list",
      body: { text: "🤖 Tenho as seguintes datas disponiveis." },
      action: {
        button: "Escolha uma data",
        sections: [
          {
            title: "Semana",
            rows: [
              { id: "ID 1.1", title: "5/Julho", description: "Terça-Feira" },
              { id: "ID 1.2", title: "6/Julho", description: "Quarta-Feira" },
              { id: "ID 1.3", title: "7/Julho", description: "Quinta-Feira" },
              { id: "ID 1.4", title: "8/Julho", description: "Sexta-Feira" },
            ],
          },
          {
            title: "Final de Semana",
            rows: [
              { id: "ID 2.1", title: "16/Julho", description: "Sábado" },
              { id: "ID 2.2", title: "23/Julho", description: "Sábado" },
            ],
          },
        ],
      },
    },
  },
  control: {
    week: [
      "05/07/2022 12:00:00",
      "06/07/2022 12:00:00",
      "07/07/2022 12:00:00",
      "08/07/2022 12:00:00",
    ],
    weekend: ["16/07/2022 12:00:00", 
              "23/07/2022 12:00:00"
    ],
  },
  dataIXC: [
    { datas: "5/Julho", dataAgenda: "05/07/2022 12:00:00" },
    { datas: "6/Julho", dataAgenda: "06/07/2022 12:00:00" },
    { datas: "7/Julho", dataAgenda: "07/07/2022 12:00:00" },
    { datas: "8/Julho", dataAgenda: "08/07/2022 12:00:00" },
    { datas: "16/Julho", dataAgenda: "16/07/2022 12:00:00" },
    { datas: "23/Julho", dataAgenda: "23/07/2022 12:00:00" },
  ],
};

const data = []
const resp = "{{5/Julho}}"
const transformObject = Object.values(response.dataIXC)
console.log(transformObject)