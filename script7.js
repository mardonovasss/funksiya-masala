// funksiya 7 - masala 

function calc(A, B, S) {
  if (S === "+") {
   return A + B;
   } else if (S === "-") {
   return A - B;
    } else if (S === "*") {
   return A * B;
   } else if (S === "/") {
    return A / B;
   } else {
   return 0;}
}
 console.log(calc(10, 15, "*"));
  console.log(calc(7, 8, "+"));