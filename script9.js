// funksiya 9 - masala 

  function sortABC(a, b, c) {
    let numbers = [a, b, c];
    numbers.sort((x, y) => x - y);
    return numbers;}
     
    console.log(sortABC(10, 5, 8));