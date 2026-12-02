import { expect } from 'chai';
import {
    returnFirstNumber, getNumberAndOccurrences, getOrderedNumberAndOccurrences, getThreeMostOccurringNumbers,
    multipliedThreeMostOccurringNumbers, getThreeLeastOccurringNumbers, multipliedThreeLeastOccurringNumbers
} from './controller.js';
import { readFileSync } from 'node:fs';

context('when there is a list of numbers', function() {
    let numbers;
    beforeEach(function () {
        numbers = readFileSync(new URL('./data', import.meta.url), 'utf-8')
            .trim()
            .split('\n')
            .map(Number);
    });


    it('returns the first number', function() {
         // when
        const result =returnFirstNumber(numbers);

        // then
        expect(result).to.equal(57);
    });

    it('returns the number and occurrence of each number', function() {
         // when
        const result = getNumberAndOccurrences(numbers);

        // then

        expect(result).to.deep.equal([
            {
                "key": 57,
                "value": 6
            },
            {
                "key": 55,
                "value": 1
            },
            {
                "key": 76,
                "value": 4
            },
            {
                "key": 78,
                "value": 3
            },
            {
                "key": 45,
                "value": 2
            },
            {
                "key": 43,
                "value": 5
            }
        ]);
    });

    it('orders number values by their number of occurrences starting from highest', function() {
         // when
        const result = getOrderedNumberAndOccurrences({ numbers, asc: false});

        // then
        expect(result).to.deep.equal([
            {
                "key": 57,
                "value": 6
            },
            {
                "key": 43,
                "value": 5
            },
            {
                "key": 76,
                "value": 4
            },
            {
                "key": 78,
                "value": 3
            },
            {
                "key": 45,
                "value": 2
            },
            {
                "key": 55,
                "value": 1
            }
        ])
    });

    it('orders number values by their number of occurrences starting from lowest', function() {
        // when
        const result = getOrderedNumberAndOccurrences({numbers, asc: true});

        // then
        expect(result).to.deep.equal([
            {
                "key": 55,
                "value": 1
            },
            {
                "key": 45,
                "value": 2
            },
            {
                "key": 78,
                "value": 3
            },
            {
                "key": 76,
                "value": 4
            },
            {
                "key": 43,
                "value": 5
            },
            {
                "key": 57,
                "value": 6
            }
        ])
    });

    it('returns the three highest occurring numbers', function() {
         // when
        const result = getThreeMostOccurringNumbers(numbers);

        // then
        expect(result).to.deep.equal([
            57,43,76
        ]);
    });

    it('returns the three least occurring numbers', function() {
         // when
        const result = getThreeLeastOccurringNumbers(numbers);

        // then
        expect(result).to.deep.equal([
            55, 45, 78
        ]);
    });

    it('returns the product of the three highest occurring numbers', function() {
         // when
        const result = multipliedThreeMostOccurringNumbers(numbers);

        // then
        expect(result).to.deep.equal(186276);
    });

    it('returns the product of the three lowest occurring numbers', function() {
         // when
        const result = multipliedThreeLeastOccurringNumbers(numbers);

        // then
        expect(result).to.deep.equal(193050);
    });


});
