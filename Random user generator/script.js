var btnGenerator = document.querySelector("#btn-generate")
var catImg = document.querySelector("#cat-img")
var catFact = document.querySelector("#cat-fact")

btnGenerator.addEventListener("click", async () => {
    
        const imgRes = await axios.get("https://dog.ceo/api/breeds/image/random")
        const dogImage = imgRes.data.message   

        const factRes = await axios.get("https://dogapi.dog/api/v2/facts")
        const factData = factRes.data.data[0].attributes.body  

        catImg.setAttribute("src", dogImage)
        catFact.innerHTML = factData
    
        console.error("Error fetching data:", error)
        catFact.innerHTML = "Failed to load data!"
    
})