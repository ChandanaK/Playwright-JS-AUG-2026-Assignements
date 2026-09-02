function sumofnnumbers(n) {
    let sum=0;
    for (let index = 1; index < n; index++) {
        sum=index+sum;
        // console.log(index);
        console.log(sum); 
    

        
    }
return sum;

}
let sumofnumbersvalue= sumofnnumbers(10);

// sumofnnumbers(10)
console.log("the sum of values are :"+sumofnumbersvalue);
