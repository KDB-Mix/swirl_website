const button = document.getElementById("redirect_att")

function redirect(){
    fetch("https://raw.githubusercontent.com/KDB-Mix/kdb-mix.github.io/refs/heads/master/projects.json").then(response => response.json()).then(
    data => {
        let links = []
        for(let project = 0; project < Object.keys(data).length; project++){
            links.push(data[Object.keys(data)[project]].link.url)
        }
        const random_link = links[Math.floor(Math.random()*links.length)]
        const a = document.createElement("a")
        a.href = random_link
        document.body.appendChild(a)
        a.click()
    }
)
}
redirect()
button.addEventListener("click", () => redirect())
