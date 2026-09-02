/*1. Write a function named `intersection` that accepts two arguments, `arr1` and `arr2`, which are
arrays of numbers, and returns an array of their intersection.
2. Ensure no duplicate elements in the resulting array. If an element appears in both `arr1` and
`arr2`, it should appear only once in the result.
3. Use a loop to find common elements. Iterate through each element of `arr1` and check if it is
present in `arr2` and not already included in the result array.
4. Include example calls to the `intersection` function with different arrays to demonstrate the
function’s functionality. Include examples with no common elements, all elements common, and
typical case*/

function intersection(arr1, arr2) {
    let intersect = [];


    arr1.forEach(arr1element => {
        arr2.forEach(element => {
            if (element === arr1element) {
                // console.log("matched: " + element + "," + arr1element);
                let matched = false;
                intersect.forEach(comonelement => {
                    if (comonelement === element) {
                        matched = true;


                    }

                })
                if (matched === false) {
                    intersect.push(element);

                }


            }
        })

    });
    return intersect;
}
let result = intersection([9, 6, 8, 0, 7, 4,3, 0], [6, 8, 4, 6, 0, 9]);
console.log("the intersection of arrays are :" + result);
