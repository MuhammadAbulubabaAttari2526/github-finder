let input = document.querySelector("#usernameInput")
let btn = document.querySelector("#searchBtn")
const profileCard = document.querySelector("#profileCard");
let status = document.querySelector("#statusText")
let img = document.querySelector("#userImg")
let name = document.querySelector("#userName")
let Bio = document.querySelector("#userBio")
let followers = document.querySelector("#followers")
let following = document.querySelector("#following")
let repos = document.querySelector("#repos")
let profile = document.querySelector("#profileLink")


async function find() {
     let user = input.value.trim()

     if (user === ""){
        status.innerText = "please enter a name"
        profileCard.style.display ="none"
        return;
     }
     status.innerText = "loading..."
        profileCard.style.display ="none"

try{
  
    let response = await fetch(`https://api.github.com/users/${user}`)
    let data = await response.json()
    if (!response.ok){
        throw new Error("User not found ❌")
    }

    img.src = data.avatar_url
    Bio.innerText = data.bio || "no bio"
    name.innerText = data.name || data.login
    followers.innerText = data.followers
    following.innerText = data.following
     repos.innerText = data.public_repos
     profile.href = data.html_url
     profileCard.style.display = "block"
     status.innerText = ""

     
}catch(error){
     status.innerText = "User not found ❌"
     profileCard.style.display ="none"

}

}
btn.addEventListener("click", find)
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") find()
})