const cities = [
    'Milan',
    'Moscow',
    'Astana',
    'Abu-Dabi',
    'Almaty',
    'New-York'
]

function createCityAutocomplete(inputId, listId, clearBtnId) {
    const inputCity = document.getElementById(inputId)
    const list = document.getElementById(listId)
    let chosenCity = ''
    const clearBtn = document.getElementById(clearBtnId)

    inputCity.addEventListener('input', (e) => {
        list.style.visibility = 'visible'
        clearBtn.style.visibility = 'visible'
        clearList()
        createList(e.target.value)
    })

    function createList(text) {
        const fragment = document.createDocumentFragment()

        const findCities = cities.filter(item => {
            const city = item.toLowerCase()
            const lowText = text.toLowerCase()

            if (city.startsWith(lowText) && text) {
                return item
            }
            if(text === ''){
                clearBtn.style.visibility = 'hidden'
                list.style.visibility = 'hidden'
            }

        })

        findCities.forEach(city => {
            const li = document.createElement('li')
            li.textContent = city
            li.addEventListener('click', (e) => {
                chosenCity = e.target.textContent
                inputCity.value = chosenCity
                clearList()
            })

            fragment.append(li)
        })

        list.append(fragment)
    }


    clearBtn.addEventListener('click', () => {

        chosenCity = ''
        inputCity.value = ''
        clearList()
        list.style.visibility = 'hidden'
        clearBtn.style.visibility = 'hidden'

    })

    function clearList() {
        list.innerHTML = ''
    }

    return {
        getCity: () => [chosenCity]
    }
}

const city1 = createCityAutocomplete('city-input', 'list', 'clear-city-input')
const city2 = createCityAutocomplete('city-input-2', 'list-2', 'clear-city-input-2')

// Если нужен экспорт
export function getCity1() {
    return city1.getCity()
}

export function getCity2() {
    return city2.getCity()
}