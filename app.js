let $ = document
let wrapperElem = $.querySelector('.wrapper')
let selectBtn = $.querySelector('.select-btn')
let options = $.querySelector('.options')
let inputElem = $.querySelector('input')

let countries = ["Afghanistan", "Algeria", "Argentina", "Australia", "Bangladesh", "Belgium", "Bhutan",
                 "Brazil", "Canada", "China", "Denmark", "Ethiopia", "Finland", "France", "Germany",
                 "Hungary", "Iceland", "India", "Indonesia", "Iran", "Italy", "Japan", "Malaysia",
                 "Maldives", "Mexico", "Morocco", "Nepal", "Netherlands", "Nigeria", "Norway", "Pakistan",
                 "Peru", "Russia", "Romania", "South Africa", "Spain", "Sri Lanka", "Sweden", "Switzerland",
                 "Thailand", "Turkey", "Uganda", "Ukraine", "United States", "United Kingdom", "Vietnam"
                ];

function addCountries(){
    let li = null
    countries.forEach( country => {
        li = `<li onclick="updateName(this)">${country}</li>`
        options.insertAdjacentHTML('beforeend', li)
    });
}

function updateName(el) {
    selectBtn.firstElementChild.innerHTML = el.textContent
    wrapperElem.classList.remove('active')

    for(let option of options.children) {
        option.innerText === el.innerText ? option.classList.add('selected') : option.classList.remove('selected')
    }

    inputElem.value = ''
}

inputElem.addEventListener('keyup', () => {
     let searchWorld = inputElem.value.toLowerCase()
     let usersCountries = countries.filter(country => country.toLowerCase().startsWith(searchWorld)).map(country => `<li onclick="updateName(this)">${country}</li>`).join('')
     options.innerHTML = usersCountries ? usersCountries : `<p style="margin-top: 10px; color: red;">Oops! Country not found :(</p>`
})

selectBtn.addEventListener('click', () => {wrapperElem.classList.toggle('active')})
window.addEventListener('load', addCountries)