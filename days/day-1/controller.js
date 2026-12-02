export const returnFirstNumber = (numbers) => {
    return numbers[0];
}

export const getNumberAndOccurrences = (numbers) => {
     const numbersSet = new Set(numbers);
     const numbersAndOccurrences = [];
     numbersSet.forEach((number) => {
         let occurrences = 0;
         numbers.forEach((num) => {
            if(num === number) occurrences++;
         });
         let obj = { key: number, value: occurrences };
         //obj[number] = occurrences;
         numbersAndOccurrences.push(obj);
     });
     return numbersAndOccurrences;
}

export const getOrderedNumberAndOccurrences = ({ numbers , asc}) => {
     const numbersAndOccurrences = getNumberAndOccurrences(numbers);
     let orderedNumbersAndOccurences;
     if(asc) {
         orderedNumbersAndOccurences = numbersAndOccurrences.sort((a,b) => a.value - b.value);
     } else {
         orderedNumbersAndOccurences = numbersAndOccurrences.sort((a,b) => b.value - a.value);
     }
     return orderedNumbersAndOccurences;
}

export const getThreeMostOccurringNumbers = (numbers) => {
    const orderedNumbersAndOccurences = getOrderedNumberAndOccurrences({ numbers, asc: false });
    const mostOccurringNumbers = orderedNumbersAndOccurences.splice(0, 3).map((number) => number.key);
    return mostOccurringNumbers;
}

export const getThreeLeastOccurringNumbers = (numbers) => {
    const orderedNumbersAndOccurences = getOrderedNumberAndOccurrences({ numbers, asc: true });
    const leastOccurringNumbers = orderedNumbersAndOccurences.splice(0, 3).map((number) => number.key);
    return leastOccurringNumbers;
}

export const multipliedThreeMostOccurringNumbers = (numbers) => {
    const mostOccurringNumbers = getThreeMostOccurringNumbers(numbers);
    const result = mostOccurringNumbers.reduce((total, currentValue) => total * currentValue);
    return result;
}

export const multipliedThreeLeastOccurringNumbers = (numbers) => {
    const leastOccurringNumbers = getThreeLeastOccurringNumbers(numbers);
    const result = leastOccurringNumbers.reduce((total, currentValue) => total * currentValue);
    return result;
}
