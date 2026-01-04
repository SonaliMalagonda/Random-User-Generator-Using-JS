var btnGenerate = document.querySelector('.header button')
var profilePic = document.querySelector('#profile-pic')
var fullName = document.querySelector('#fullName')
var emailAddress = document.querySelector('#emailAddress')
var gender = document.querySelector('#gender')
var mobileNo = document.querySelector('#mobileNo')

btnGenerate.addEventListener('click',async()=>{
    const rawRes = await fetch('https://randomuser.me/api/')
    const data = await rawRes.json()
    const user = data.results[0]
    profilePic.setAttribute('src',user.picture.large)
    console.log(user)
    gender.innerHTML = user.gender
    mobileNo.innerHTML = user.cell
    emailAddress.innerHTML = user.emailAddress
    fullName.innerHTML = `${user.name.title} ${user.name.first} ${user.name.last}`
})


