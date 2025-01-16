export function build(numbersofbreaks){
  
    let id
    let i = 1
    id = setInterval(() => {
      if (i===numbersofbreaks){
        clearInterval(id)
      }
      let div = document.createElement("div")
      div.dataset.id = "brick-" + i
      if (i%3===2){
        div.dataset.foundation = "true"
      }
      
        document.body.appendChild(div)
      i++
  }, 100);
  }
export function repair(ids){
  ids.
  
}
export function destroy(){
  
}