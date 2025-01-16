function debounce(func, delay){
  let id
  return function(...arg){
    clearTimeout(id)
    id = setTimeout(()=>{
      func(...arg)
    },delay)
  }
}
function opDebounce(func, delay , option = {}){
  let id
  return function(...arg){
      if (option.leading === true){
    func(...arg)
    opDebounce.leading = false
  }
    clearTimeout(id)
    id = setTimeout(()=>{
      func(...arg)
    },delay)
  }
}