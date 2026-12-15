export function mergeSort(array) {
  if (array.length <= 1) {
    return array;
  }

  const middle = Math.floor(array.length / 2);
  const leftPart = mergeSort(array.slice(0, middle));
  const rightPart = mergeSort(array.slice(middle));

  const sorted = merge(leftPart, rightPart);

  return sorted;
}

function merge(left, right) {
  let merged = [];

  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] > right[j]) {
      merged.push(right[j]);
      j++;
    }
    else {
      merged.push(left[i]);
      i++;
    }
  }

  if (left.length === i) {
    merged = merged.concat(right.slice(j));
  }
  if (right.length === j) {
    merged = merged.concat(left.slice(i));
  }

  return merged;
}