const cleanText = text => text.trim();

const capitalize = text => {
    let start = text[0].toUpperCase();
    let end = text.slice(1).toLowerCase();
    return `${start}${end}`;
}

const formatDisplayName = (firstName, lastName) => {
    firstName = capitalize(cleanText(firstName))
    lastName = capitalize(cleanText(lastName))
    return `${firstName} ${lastName}`;
}

console.log(formatDisplayName('  ava', 'STONE  '));
console.log(formatDisplayName('nOAh', '  kim'));
console.log(formatDisplayName('  mINA  ', 'pATEL'));