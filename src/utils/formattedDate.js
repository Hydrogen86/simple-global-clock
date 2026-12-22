function getWeekDayName(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'long'
    })
}

function getMonthName(date) {
    return date.toLocaleDateString('en-US', {
        month: 'long'
    })
}

export {
    getWeekDayName,
    getMonthName
}