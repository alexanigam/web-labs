function pickPropArray(objects, property) {
    const result = [];

    for (const object of objects) {
        if (Object.hasOwn(object, property)) {
            result.push(object[property]);
        }
    }

    return result;
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];

const result = pickPropArray(students, 'name');
console.log(result);

// -----------------------------------------

function createCounter() {
    let count = 0;

    return function () {
        count = count + 1;
        console.log(count);
    };
}

const counter1 = createCounter();

counter1();
counter1();

const counter2 = createCounter();

counter2();
counter2();

// -----------------------------------------

function spinWords(sentence) {
    const words = sentence.split(' ');

    for (let i = 0; i < words.length; i++) {
        if (words[i].length >= 5) {
            words[i] = words[i].split('').reverse().join('');
        }
    }

    return words.join(' ');
}

const result1 = spinWords('Привет от Legacy');
console.log(result1);

const result2 = spinWords('This is a test');
console.log(result2);

// -----------------------------------------

function findPairIndices(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}

const numsForTask4 = [2, 7, 11, 15];
const targetForTask4 = 9;

const pairIndices = findPairIndices(numsForTask4, targetForTask4);
console.log(pairIndices);

// -----------------------------------------

function longestCommonSequence(strings) {
    if (strings.length === 0) {
        return '';
    }

    let shortest = strings[0];

    for (const string of strings) {
        if (string.length < shortest.length) {
            shortest = string;
        }
    }

    for (let length = shortest.length; length >= 2; length--) {
        for (let start = 0; start <= shortest.length - length; start++) {
            const candidate = shortest.slice(start, start + length);
            let foundInAll = true;

            for (const string of strings) {
                if (!string.includes(candidate)) {
                    foundInAll = false;
                    break;
                }
            }

            if (foundInAll) {
                return candidate;
            }
        }
    }

    return '';
}

const sequenceResult1 = longestCommonSequence([
    'цветок',
    'поток',
    'хлопок'
]);
console.log('Первый пример:', JSON.stringify(sequenceResult1));

const sequenceResult2 = longestCommonSequence([
    'собака',
    'гоночная машина',
    'машина'
]);
console.log('Второй пример:', JSON.stringify(sequenceResult2));