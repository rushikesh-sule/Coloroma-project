let area = document.getElementById('area')

function changeBgColor(color){
    area.style.background = "none"
    document.getElementById('area').style.backgroundColor = color
}
function  changeTextColor(color){
    document.getElementById('area').style.color = color

}
function changeFont(name){
    document.getElementById('area').style.fontFamily = name

}
function changeBgImage(bgname){
     area.style.background =`url('${bgname}')`
}