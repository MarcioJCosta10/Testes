let responseLastMessageNMT = {
  template: {
    recipient_type: "individual",
    type: "interactive",
    interactive: {
      type: "list",
      body: { text: "Para qual etapa gostaria de retornar?🤔" },
      action: {
        button: "Opções",
        sections: [
          {
            title: "Recomendado",
            rows: [
              {
                id: "ID 1.1",
                title: "Início",
                description: "Voltar ao menu inicial",
              },
              {
                id: "ID 1.2",
                title: "Menu Assinante",
                description: "Ir ao menu do assinante",
              },
            ],
          },
          {
            title: "Ajuda",
            rows: [
              {
                id: "ID 3.1",
                title: "Atendimento Humano",
                description: "Falar com um de nosso colaboradores",
              },
            ],
          },
        ],
      },
    },
  },
  control: {
    Inicio: { idBlock: "welcome", idFlow: "testprincipal", idMasterState: "" },
    "Menu Assinante": {
      idBlock: "e06998d1-f13e-4916-b151-4b3ddb86a9d7",
      idFlow: "testprincipal",
      idMasterState: "",
    },
    "Atendimento Humano": {
      idBlock: "d6e7e604-236c-4f32-b6d6-76c6e16a0b10",
      idFlow: "testprincipal",
      idMasterState: "",
    },
  },
};

let templateQuick = {
  scope: "immediate",
  text: "Escolha uma opção aqui ⬇️",
  options: [
  ],
};


for(let i = 0 ; i < responseLastMessageNMT.template.interactive.action.sections[0].rows.length; i++ ){
    templateQuick.options.push({"text":responseLastMessageNMT.template.interactive.action.sections[0].rows[i].title })
}
templateQuick.options.push ({"text": "Atendimento Humano"})

