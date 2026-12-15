const formatName = (firstName, lastName) => {
    return `${firstName} ${lastName}`;
}

const getGreeting = (timeOfDay) => {
    let result = "";

    switch(timeOfDay) {
        case "morning": result = "Good morning"
            break;
        case "afternoon": result = "Good afternoon"
            break;
        case "evening": result = "Good evening"
            break;
    }
    return result;
}

const createGreeting = (firstName, lastName, timeOfDay) => {
    return `${getGreeting(timeOfDay)}, ${formatName(firstName, lastName)}`;
}

console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));