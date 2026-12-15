import { mergeSort } from "./merge-sort.js";

test("handles empty array", () => {
    expect(mergeSort([])).toEqual([]);
});
test("handles 1 element array", () => {
    expect(mergeSort([73])).toEqual([73]);
});
test("handles unsorted array (easy)", () => {
    expect(mergeSort([3, 2])).toEqual([2, 3]);
});
test("handles unsorted array (hard)", () => {
    expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
});
test("handles unsorted array (very hard)", () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
test("handles unsorted array (very very hard)", () => {
    expect(mergeSort([84, 3, 97, 42, 19, 65, 8, 91, 27, 53, 76, 12, 60, 35, 49])).toEqual([3, 8, 12, 19, 27, 35, 42, 49, 53, 60, 65, 76, 84, 91, 97]);
});