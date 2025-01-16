export function build(numbersofbreaks){
  let id
  let i = 1
  id = setInterval(() => {
    if (i===numbersofbreaks+1){
      clearInterval(id)
    }
    let div = document.createElement("div")
    div.dataset.id = "brick-" + i
    document.body.append(div)
    i++
}, 100);
}
export function repair(){
  
}
export function destroy(){
  
}