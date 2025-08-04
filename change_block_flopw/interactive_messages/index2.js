//import library
const fs = require("fs");
const util = require("util");

//read json
const flow = JSON.parse(fs.readFileSync("./botFlow2.json")).flow;
//get uri and name block

// let control = []
// for (let state in flow) {
//   let contentAction = flow[state].$contentActions;
//   // if(flow[state].$title!= undefined){
//   //   control.push(flow[state].$title);
//   // }  
//     for (item in contentAction) {
//       if (contentAction[item].action) {
//         if (contentAction[item].action.settings.content) {
//           if(contentAction[item].action.settings.content.uri!= undefined){
//             control.push(contentAction[item].action.settings.content.uri);
//             control.push(flow[state].$title)
//           }          
//       }
//     }
//   }
// }
// console.log(control);


// get all texts
let control = []
for (let state in flow) {
  let contentAction = flow[state].$contentActions; 
    for (item in contentAction) {
      if (contentAction[item].action) 
      {        
        if(contentAction[item].action.settings.type == "text/plain")
        {
          //console.log(contentAction[item].action.settings.content);
          control.push(contentAction[item].action.settings.content)
          
        }
        if(contentAction[item].action["$cardContent"])
        {
          if(contentAction[item].action["$cardContent"].document.type == "text/plain")
          {
            //console.log(contentAction[item].action["$cardContent"].document.content);
            control.push(contentAction[item].action["$cardContent"].document.content)
          }
          
          
        }
        
        

      }
  }
}

console.log(control);
// //insert # in all blocks
// for (let state in flow) {
//         flow[state].$title = `#${flow[state].$title}`;
//      }

//insert # in block with no user inputs
/*
for (let state in flow) {
  let contentAction = flow[state].$contentActions;
  for (item in contentAction) {
   if (contentAction[item].action) {
      if (contentAction[item].action) {
        flow[state].$title = `#${flow[state].$title}`;
        break;
     }
    }
  }
}  
// define new defaultOutpu for fallback
 for (let state in flow){  
  if(flow[state].$title.charAt(0)!="#") 
  flow[state].$defaultOutput = {
   "stateId": "fallback",
   "$invalid": false
  }
} */

fs.writeFileSync("newFlow2.json", JSON.stringify({ control }));
