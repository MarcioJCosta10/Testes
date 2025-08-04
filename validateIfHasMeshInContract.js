let response = {
    "page": "1",
    "total": 4,
    "rows": [
        {
            "id": "2300",
            "cell": [
                "2300",
                "2 Locação Roteador Mesh",
                "",
                "2 Locação Roteador Mesh",
                "1",
                "24,90",
                "24,90",
                "",
                "",
                "24,90",
                "24,90",
                "Contrato",
                "16909",
                "",
                "0"
            ]
        },
        {
            "id": "2272",
            "cell": [
                "2272",
                "1 Locação Roteador Mesh",
                "",
                "1 Locação Roteador Mesh",
                "1",
                "24,90",
                "24,90",
                "",
                "",
                "24,90",
                "24,90",
                "Contrato",
                "16909",
                "",
                "0"
            ]
        },
        {
            "id": "42",
            "cell": [
                "42",
                "MULTI 50 (SVA)",
                "",
                "2 MULTI 50 (SCI)",
                "1",
                "31,96",
                "31,96",
                "",
                "",
                "31,96",
                "31,96",
                "Plano",
                "16909",
                "",
                "0"
            ]
        },
        {
            "id": "4",
            "cell": [
                "4",
                "MULTI 50 (SCM)",
                "MULTI_50",
                "",
                "1",
                "47,94",
                "47,94",
                "",
                "",
                "47,94",
                "47,94",
                "Plano",
                "16909",
                "",
                "0"
            ]
        }
    ],
    "tot": [
        "129,70",
        false,
        false,
        "129,70"
    ]
}
let hasMesh = false
for(item in response.rows){
    if (response.rows[item].id == "2300" || response.rows[item].id == "2272"){
        hasMesh = true
    };
   
}
console.log(hasMesh);