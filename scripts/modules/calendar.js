const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]
const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S','S']

function getById(id){
    return document.getElementById(id)
}

const tripTypeRadios = document.getElementsByName('way')

let counterRadio = 1

tripTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
            // this.value это строка "0" или "1" из HTML
            let value = Number(e.target.value)
            hundleCounterBtn(value)
    })
})

function hundleCounterBtn(value) {
    setStyleItem(value)
    return counterRadio = value
}

function setStyleItem(counterRadio){
    const returnItem = document.getElementById('returned-item')
    if (counterRadio == 0) {
        returnItem.style.backgroundColor = '#0578FF1A'
    } else if (counterRadio == 1) {
        returnItem.style.backgroundColor = 'white'
    }
}

let date = new Date()

let curMonth = {
    month: date.getMonth(),
    year: date.getFullYear()
}
let nextMonth = {
    month: date.getMonth() + 1,
    year: date.getFullYear()
}

function showMonth({ year, month }) {
    const calendar = document.createElement('div')
    calendar.classList.add('days')
    calendar.id = 'days'

    const monthTitle = document.createElement('div')
    monthTitle.classList.add('month-title')
    monthTitle.textContent = `${months[month]} ${year}`


    let firstDayOfMonth = new Date(year, month, 7).getDay()
    let lastDayOfMonth = new Date(year, month+1, 0).getDate()

    for(let i = 1; i <= lastDayOfMonth; i+=1){
        // добавление предыдущих дней месяца
        if(i === 1){
            for(let j = 0; j < firstDayOfMonth; j+=1){
                let day = document.createElement('div')
                day.classList.add('day-title')
                calendar.append(day)
            }
        }

        let day = document.createElement('div')
        day.textContent = i
        day.classList.add('day-title')

        day.dataset.date = new Date(year, month, i).toLocaleDateString()
        day.addEventListener('click', ()=>{
            paintDay(day)
        })

        allDays.push(day)
        calendar.append(day)

        if(i === lastDayOfMonth){
            let remainDays = new Date(year, month, i).getDay()

            for(remainDays; remainDays < 7; remainDays+=1){
                let day = document.createElement('div')
                day.classList.add('day-title', 'inactive')
                calendar.append(day)
            }
        }
    }

    const monthBlock = document.createElement('div')
    monthBlock.classList.add('month')

    monthBlock.append(monthTitle, createDaysTitle(), calendar)

    getById('month-box').append(monthBlock)
}

let counterClick = 0
let allDays = []
let clickedDays = []
let beetweenDays = []


function paintDay(day){
    if(counterRadio == 0) {
        if (clickedDays.length > 0) {
            clickedDays.forEach(item => item.style.backgroundColor = 'inherit')
            clickedDays = []
        }
        if (beetweenDays.length > 0) {
            beetweenDays.forEach(item => item.style.backgroundColor = 'inherit')
            beetweenDays = []
        }

        clickedDays = [day]
        day.style.backgroundColor = '#0578FF'
        day.style.borderRadius = '100px'
        counterClick = 1
        return
    }

    if(counterClick > 1){
        resetPaintedDays()
    }
    if(clickedDays.length && day.dataset.date < clickedDays[0].dataset.date){
        return
    }

    clickedDays.push(day)

    if(counterClick === 1){
        let first = allDays.indexOf(clickedDays[0])
        let last = allDays.indexOf(clickedDays[1])
        beetweenDays = allDays.slice(first+1, last)
        beetweenDays.forEach(item => item.style.backgroundColor = '#0000000A')
    }

    day.style.backgroundColor = '#0578FF'
    day.style.borderRadius = '100px'
    counterClick+=1
}

function createDaysTitle(){
    const daysTitleBlock = document.createElement('div')
    daysTitleBlock.classList.add('daysTitle')

    daysOfWeek.forEach(item => {
        let day = document.createElement('div')
        day.textContent = item
        day.classList.add('day-title')
        daysTitleBlock.append(day)
    })

    return daysTitleBlock
}

function showNextMonth() {
    if(curMonth.month === 11){
        curMonth.month = 0
        curMonth.year += 1
    } else {
        curMonth.month +=1
    }

    if(nextMonth.month === 11){
        nextMonth.month = 0
        nextMonth.year += 1
    } else {
        nextMonth.month +=1
    }

    clearBlock()
    createMonthes()
}
function showPrevMonth() {
    if(curMonth.month === 0){
        curMonth.month = 11
        curMonth.year -= 1
    } else {
        curMonth.month -= 1
    }

    if(nextMonth.month === 0){
        nextMonth.month = 11
        nextMonth.year -=1
    } else {
        nextMonth.month-=1
    }
    clearBlock()
    createMonthes()
}

function createMonthes() {
    showMonth(curMonth)
    showMonth(nextMonth)
}

export function createCalendar(){
    getById('next').addEventListener('click',showNextMonth)
    getById('prev').addEventListener('click',showPrevMonth)

    createMonthes()
}

function clearBlock(){
    getById('month-box').innerHTML = ''
}

let showCalendar = false

function toggleCalendar(){
    const calendar = getById('calendar')
    if(showCalendar){
        calendar.style.display = 'none'
    }else{
        calendar.style.display = 'block'
    }

    showCalendar = !showCalendar
}

getById('hide').addEventListener('click', toggleCalendar)

const resetBtn = getById('reset')
const applyBtn = getById('apply')
const returnSpan = getById('return')
const departSpan = getById('depart')

function resetPaintedDays(withSpans) {
    counterClick = 0
    clickedDays.forEach(item => item.style.backgroundColor = 'inherit')
    clickedDays = []
    beetweenDays.forEach(item => item.style.backgroundColor = 'inherit')
    beetweenDays = []

    if(withSpans){
        returnSpan.textContent = 'Return'
        departSpan.textContent = 'Depart'
    }
}

applyBtn.addEventListener('click', () => {

    if(counterRadio == 0) {
        if(clickedDays.length !== 1){
            return
        }

        const [departDate] = clickedDays
        departSpan.textContent = departDate.dataset.date
        returnSpan.textContent = 'Return'
        toggleCalendar()
        return
    }

    if(clickedDays.length !== 2){
        return
    }

    const [departDate, returnDate] = clickedDays

    returnSpan.textContent = returnDate.dataset.date
    departSpan.textContent = departDate.dataset.date

    toggleCalendar()
})

resetBtn.addEventListener('click', () => {
    resetPaintedDays(true)
})

function validateDates() {
    if(!clickedDays.length) return null

    if(counterRadio == 0) {
        return [clickedDays[0]?.dataset.date || null]
    }

    const dates = clickedDays.map(div => div?.dataset.date || null)

    if(dates.length === 2){
        return dates
    } else {
        return null
    }
}

export function getDates(){
    return validateDates()
}
