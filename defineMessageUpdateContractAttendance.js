
//function run(hasContractIdModel1) {

	//let response = //JSON.parse(hasContractIdModel1)
	let arrayIds = ["91844"]//response.arrayIds

    let message = arrayIds.reduce((accumulator, item ) => {
        return accumulator + item +"; ";
    }, "Atualização contratual realizada através do whatsapp\nContrato(s): ")

    console.log(message);
//}