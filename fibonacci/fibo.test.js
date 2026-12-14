import { fibs, fibsRec } from "./fibo.js";

describe("plain function", () => {
    test("handles 1", () => {
        expect(fibs(1)).toEqual([0]);
    })

    test("handles 3", () => {
        expect(fibs(3)).toEqual([0, 1, 1]);
    })

    test("gives the correct set of numbers in an array for 8", () => {
        const input = 8;
        const expected = [0, 1, 1, 2, 3, 5, 8, 13];
        const actual = fibs(input);

        expect(actual).toEqual(expected);
    })
});

describe("recursive function", () => {
    test("handles 1", () => {
        expect(fibsRec(1)).toEqual([0]);
    })
    test("handles 3", () => {
        expect(fibsRec(3)).toEqual([0, 1, 1]);
    })
     test("handles 4", () => {
        expect(fibsRec(4)).toEqual([0, 1, 1,2]);
    })    

    test("gives the correct set of numbers in an array for 8", () => {
        const input = 8;
        const expected = [0, 1, 1, 2, 3, 5, 8, 13];
        const actual = fibsRec(input);

        expect(actual).toEqual(expected);
    })
});