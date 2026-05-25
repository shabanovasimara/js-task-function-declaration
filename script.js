// task1
function number(n) {
    console.log(1 / n);
}
number(45);

// task2
function num(k) {
    let count = 0;
    while (k > 0) {
        count++;
        k = Math.floor(k / 10);
    }
    console.log(count);
}
num(257);

// task3
function numm(t) {
    sum = 0;
    for (i = 1; i <= t; i++) {
        if (i % 2 === 0) {
            sum += i;
        }

    }
    console.log(sum);
}
numm(6)