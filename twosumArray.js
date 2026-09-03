let results = [];
const nums = [2, 4, 7, 8, 11, 14];
const target = 18;

nums.forEach((element, i) => {
    nums.forEach((element2, j) => {
        sum = element + element2;
        if (j > i && sum === target) {
            results.push([i, j]);

        }

    });
});

console.log(results);
