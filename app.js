// CHPATER NO FOURTEEN TO SIXTEEN 

// 1)
// var studentname =[];

// 2)
// var studentname =[];
// 3)
// // var Names = ["ali","Ahmed","hassan","usman"];

// 4)
// var numbers = [2,4,6,8,10];

// 5)
// var Bolean = [true,false,false,true];

// 6) 
// var mixArray = ["karachi","lahore",2,4,6,true,false];

// 7)
// var qualifications = ["SSC","HSC","BCS","BS","BCOM","MS","M.PHIL","PHD"];

// document.write("<h1>Qualifications:</h1>"+`<ol>
// <li>${qualifications[0]}</li>
// <li>${qualifications[1]}</li>
// <li>${qualifications[2]}</li>
// <li>${qualifications[3]}</li>
// <li>${qualifications[4]}</li>
// <li>${qualifications[5]}</li>
// <li>${qualifications[6]}</li>
// <li>${qualifications[7]}</li>
//</ol>`);
    
// 8)
// var students = ["Michael","John","Tony"];
// var studentsMakrs = [320,230,480];
// var percentge = [studentsMakrs[0]*100/500,studentsMakrs[1]*100/500,studentsMakrs[2]*100/500];

// document.write("Score of ",Students[0]," is ", StudentsMakrs[0],". Percentage: ",percentge[0],"<br>");
// document.write("Score of ",Students[1]," is ", StudentsMakrs[1],". Percentage: ",percentge[1],"<br>");
// document.write("Score of ",Students[2]," is ", StudentsMakrs[2],". Percentage: ",percentge[2]);

// 9)
// var colors = ["red","blue","orange","yellow","purple"];
// document.write(`${colors}`);

// var colorInput = prompt("What color do you want to add to the beginning of the array?");
//  colors.unshift(colorInput);
// document.write(`${colors}`);

// var colorInput = prompt("What color do you want to add to the end of the array?");
//  colors.push(colorInput);
// document.write(`${colors}`);

// var colorInput = prompt("Addd two or more colors to thre beginning of the array.");
//  colors.unshift(colorInput);
// document.write(`${colors}`);

// document.write(`orignal array = ${colors} <br>`)
// colors.shift();
// document.write(` ${colors}`);

// document.write(`orignal array = ${colors} <br>`)
// colors.pop();
// document.write(` ${colors}`);

// document.write("<h1>Add new colors in Array:</h1> ");

// var colorInput = prompt("Add new colors in Array.");
// var startingValue = +prompt("Enter starrting value where you want to add color.");
// var delValue = +prompt("Add value where you want to delete index.");
// colors.splice(startingValue,delValue,colorInput);
// document.write("<h3>",colors,"</h3");

// document.write("<h1> Index number you want to delete from  Array:</h1> ");
//  var startingValue = +prompt("Enter starrting value where you want to delete color.");
// var delValue = +prompt("Add value where you want to delete index.");
// colors.splice(startingValue,delValue);
// document.write(colors);

// 10)
// var num =  [320,230,480,120];
// document.write("<h3>Score of students: ",num ,"</h3>");
// num.sort()
// document.write("<h3>Ordered Score of students: ",num ,"</h3>");

// 11)

// var cities = ["Karachi","Lahore","Islamabad","Quetta","Peshawar"];
// document.write("Cities list:<br>",Cities);
//  var selectedCities = Cities.slice(2,4);
// document.write("<br>Selected Cities list:<br>",selectedCities);

// 12)

// var arr = ["This","is","my","cat"];
// document.write("<h1> Array:<br>",arr,"</h1>");
// var sting = arr.join(" ");
// document.write("<h1> String:<br>",sting,"</h1>");

// 13)

// var decives = ["keyboard","mouse","printer","monitor"];
// document.write(`<h1> Out:<br>${decives[0]}<br>
//         Out:<br>${decives[1]}<br>
//         Out:<br>${decives[2]}<br>
//         Out:<br>${decives[3]} </h1>`)

// 14)
// var decives = ["keyboard","mouse","printer","monitor"];
// document.write(`<h1> Out:<br>${decives[3]}<br>
//          Out:<br>${decives[2]}<br>
//          Out:<br>${decives[1]}<br>
//          Out:<br>${decives[0]} </h1>`)

// 15)
// var companies =["Apple","Samsung","Motorola","Nokia","Sony","Haier"];
// document.write(`<select>
//   <option>${companies[0]}</option>  
//   <option>${companies[1]}</option>
//   <option>${companies[2]}</option>
//   <option>${companies[3]}</option>
//   <option>${companies[4]}</option>
// </select>`)