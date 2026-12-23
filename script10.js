// funksiya 10- masala 

function isPowerN(K, N) {
   if (K <= 0 || N <= 0) {
  return false;}
   
      if (N === 1) {
        return K === 1;}
    while (K > 1) {
        if (K % N !== 0) {
            return false;}
           K = K / N;}
        return K === 1;}
    console.log(isPowerN(8, 2));