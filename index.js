const user = document.getElementById("user")
const body = document.querySelector("body")


user.addEventListener("click", () => {
    const shadow = document.createElement("div")
    shadow.classList.add("shadow")
    const userFixed = document.createElement("div")
    userFixed.classList.add("userFixed")

    const logOut = document.createElement("p")
    logOut.classList.add("userFxbtn")
    logOut.innerHTML = "Log out"

    const userFxbtn = document.createElement("p")
    userFxbtn.classList.add("userFxbtn")
    userFxbtn.textContent = "Menu"
    
    userFixed.appendChild(userFxbtn )
    userFixed.appendChild(logOut)
    shadow.appendChild(userFixed)
    body.appendChild(shadow)

    shadow.addEventListener("click", () => {
        shadow.remove()
    })

    userFxbtn.addEventListener("click", () => {
        shadow.remove()
    })

    userFixed.addEventListener("click", (e) => {
        e.stopPropagation()
    })
})


const info = document.getElementById("info")

info.addEventListener("click", () => {
    const shadow1 = document.createElement("div")
    shadow1.classList.add("shadow")

    const infoTxt = document.createElement("div")
    infoTxt.textContent = 
                    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Saepe quas commodi velit doloribus! Illo placeat molestiae nobis, magnam, maxime nulla quod quia vitae consequatur quaerat quos quasi porro tempore ab illum eum, magni accusamus nam deserunt? Voluptatem repellendus nemo corporis nisi exercitationem, ea numquam tempora molestias at placeat possimus veniam, assumenda necessitatibus nostrum qui excepturi unde dolorum libero consequuntur officiis ratione tempore rem suscipit reprehenderit. Beatae ducimus distinctio aperiam exercitationem, quibusdam eligendi praesentium recusandae non accusantium nobis blanditiis, fugit, consectetur laborum quia. Neque numquam vitae reprehenderit maiores itaque commodi eveniet obcaecati dolore, cupiditate, aliquam adipisci quis autem accusantium laborum illo ipsa sit quas tempore, vero atque blanditiis odio nostrum. Ratione labore veniam dolor ab et exercitationem cupiditate, hic, nulla aspernatur quae qui! Sunt quos voluptates, asperiores magnam mollitia eveniet, quaerat alias rem fuga accusamus voluptatem possimus labore ex? Tempora non explicabo voluptatum inventore! Modi qui sapiente ullam consequatur voluptate consectetur vero earum architecto assumenda recusandae. Minus cum provident eveniet totam. Hic natus laborum quibusdam, consequuntur accusamus dolore facilis tempore doloribus. Earum sed quia ullam, libero ratione minus minima aut maiores omnis ex repellendus eaque culpa nam esse amet in saepe aperiam incidunt. Molestias consectetur culpa facere quasi ratione minus. Iure?"


    infoTxt.classList.add("info__text")

    const infoExit = document.createElement("button")
    infoExit.textContent = "< Menu"
    infoExit.classList.add("info__exit")

    shadow1.appendChild(infoExit)
    shadow1.appendChild(infoTxt)
    body.appendChild(shadow1)

    shadow1.addEventListener("click", () => {
        shadow1.remove()
    })

    infoTxt.addEventListener("click", (a) => {
        a.stopPropagation()
    })
})

