import { fibonacci } from "./fibo.js";

test("gives the correct set of numbers in an array for 8", () => {
    const input = 8;
    const expected = [0, 1, 1, 2, 3, 5, 8, 13];
    const actual = fibonacci(input);

    expect(actual).toEqual(expected);
})