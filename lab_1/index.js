const tagDiv = document.querySelector('#div')

const p = 3.14
const V = () => {
    const ans = p * prompt('R')**2 * prompt('H')
    const tagP = document.createElement('p')
    tagP.innerText=`1 задание: ${ans}`
    tagDiv.appendChild(tagP)
    return ans
}

V()

const findWhether = () => {
    const x = prompt('X')
    const y = prompt('Y')
    const R = prompt('R')

    const tagP = document.createElement('p')

    if (x**2 + y**2 <= R**2) {
        console.log(1)
        tagP.innerText=`2 задание${1}`
        tagDiv.appendChild(tagP)
        return 1
    } else {
        console.log(0)
        tagP.innerText=`2 задание: ${0}`
        tagDiv.appendChild(tagP)
        return 0
    }
}

findWhether()

const ySin = () => {
    const x = prompt('X')
    for (let i = 0; i <= 180; i+=10 ) {
        const rad = x * (p / 180)
        console.log(rad)
        const tagP = document.createElement('p')
        tagP.innerText=Math.sin(rad)
        tagDiv.appendChild(tagP)
    }
}

ySin()