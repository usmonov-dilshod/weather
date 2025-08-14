export function getTime(dt, type) {
    const milsec = dt * 1000;
    const date = new Date(milsec)
    const min = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
    const result = type == 'hours' ? date.getHours() :
                type == 'min' ? min :
                type == 'weekday' ? date.toLocaleString('ru-RU', {weekday: 'short'}) :
                type == 'day' ? date.toLocaleString('ru-RU', {day: 'numeric'}) :
                type == 'month' ? date.toLocaleString('ru-RU', {month: 'short'}) : ''
    return result
}