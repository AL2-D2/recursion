export function fibs(number) {

    if (number === 1) {
        return [0];
    }
    else if (number === 2) {
        return [0, 1];
    }

    const fiboArray = [0, 1];

    for (let i = 1; i < number - 1; i++) {
        const previous = fiboArray[(i + number - 1) % number];
        const current = fiboArray[i];

        fiboArray.push(previous + current);
    }
    return fiboArray;
}

export function fibsRec(number) {

    if (number === 1) {
        return [0];
    }
    if (number === 2) {
        return [0, 1];
    }

    const fibonacciArray = fibsRec(number - 1);
    const length = fibonacciArray.length;

    const previous = fibonacciArray[length - 1];
    const current = fibonacciArray[length - 2];

    fibonacciArray.push(previous + current);

    return fibonacciArray;
}