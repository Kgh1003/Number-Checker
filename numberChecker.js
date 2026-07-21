function isPositive(number) {
    if (number > 0) {
        return true;
    } else {
        return false;
    }
}

function isNegative(number) {
    if (number < 0) {
        return true;
    } else {
        return false;
    }
}

function isZero(number) {
    if (number === 0) {
        return true;
    } else {
        return false;
    }
}

function isEven(number) {
    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

function isOdd(number) {
    if (number % 2 !== 0) {
        return true;
    } else {
        return false;
    }
}

function describeNumber(number) {
    let description = {};
    description.positive = isPositive(number);
    description.negative = isNegative(number);
    description.zero = isZero(number);
    description.even = isEven(number);
    description.odd = isOdd(number);
    return description;
}
console.log(describeNumber(8));
console.log(describeNumber(-3));
console.log(describeNumber(0));
console.log(describeNumber(7));