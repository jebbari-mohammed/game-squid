export function build(numbersofbreaks){
  
    let id
    let i = 1
    id = setInterval(() => {
      if (i===numbersofbreaks){
        clearInterval(id)
      }
      let div = document.createElement("div")
      div.id = "brick-" + i
      if (i%3===2){
        div.dataset.foundation = true
      }
      
        document.body.appendChild(div)
      i++
  }, 100);
  }
  export function repair(...ids){
    ids.forEach(id => {
        let div = document.getElementById(id)
        if (div.dataset.foundation){
            div.dataset.repaired = "in progress"
        } else{
            div.dataset.repaired = "true"
        }
    });
  }
  export function destroy(){
    let divs = document.getElementsByTagName("div")
    if (divs.length !== 0){
divs[divs.length-1].remove()
    }
    
  }