

    let scmNewPlan = "18.11"
    let tot1 = parseFloat(scmNewPlan)

    let sciNewPlan = "12.08"
    let tot2 = parseFloat(sciNewPlan)

    let uolNewPlan = "9.90"
    let tot3 = parseFloat(uolNewPlan)

    let watchNewPlan = "39.90"
    let tot4 = parseFloat(watchNewPlan)

    let increase = "0.01"
    let tot5 = parseFloat(increase)

    if(increase < 0){
        tot5 = tot5 * -1
        tot1 = tot1 - tot5
   }
   console.log(tot1)

    let total =  tot1 + tot2 + tot3 + tot4 + tot5 
