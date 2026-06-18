const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")
ctx.beginPath()
ctx.arc(100,100,30,0,2*Math.PI)
ctx.fill()
ctx.fillStyle = "violet"

