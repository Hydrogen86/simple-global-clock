// const timezone = Intl.DateTimeFormat()
//     .resolvedOptions()
//     .timeZone

// console.log(timezone)

function formattedTime (time, format) {
    return time.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: format
    })
}

export {
    formattedTime
}
