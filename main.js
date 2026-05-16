const resetButton = document.getElementById("resetButton")
const p = document.querySelector("p")
const field = document.querySelectorAll(".field")

let player = "player O"

const winningChance = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

let count = 0


const reset = () => {
    for (let btn of field) {
        btn.innerText = ""
        btn.disabled = false
        p.innerText ="Player's  Turn"
        btn.classList.remove("animate-pulse")
        count = 0
    }
}



field.forEach((btn) => {
    btn.addEventListener("click", () => {    
        
        if (player === "player O") {
            p.innerText = "player X turn"
            btn.innerText = "O"
            p.className = "text-center  mb-6 font-extrabold text-2xl text-green-500"
            btn.classList.add("animate-pulse", "text-red-400")
            player = "player X"
            
            btn.block
        } else {
            p.innerText = "payer O turn"
            btn.innerHTML = "X"
            p.className = "text-center  mb-6 font-extrabold text-2xl text-emerald-300"
            btn.classList.add("text-emerald-300")
            player = "player O"
        }
        btn.disabled = true
        count = count+1
        winningPosibility()

        if (count===9){
            p.innerText = "😞 Match Draw "
            p.className = "text-center  mb-6 font-extrabold text-3xl text-red-500"
        }
    })
    

})

let disable = ()=>{
    for (let btn of field){
        btn.disabled = true
    }
}


const winningPosibility = () => {
    for (let winner of winningChance) {
        let box1 = field[winner[0]].innerText
        let box2 = field[winner[1]].innerText
        let box3 = field[winner[2]].innerText
        if (box1 !== "" && box2 !== "" && box3 !== "")
            if (box1 === box2 && box2 === box3) {
                p.innerText = `🎉player ${box1} is winner `
                p.className = "text-center  mb-6 font-extrabold text-3xl text-emerald-500"
            disable()

            }

    }
}

resetButton.addEventListener("click", reset)





