let date = document.getElementById("date")
let day = document.getElementById("day")
 let month = document.getElementById("month")
 let year = document.getElementById("year")
let week = ["понедельник","вторник","среда","четверг","пятница","суббота","воскресенье"]
let getMonth = ["январь","февраль","март ","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"]
 let today = new Date()
 date.innerHTML = today.getDate()
 day.innerHTML = week[today.getDay()]
 year.innerHTML = today.getFullYear()
 month.innerHTML = getMonth[today.getMonth()]  
  console.log(week[4])
  console.log(getMonth)


