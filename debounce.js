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
  if (option.leading === true){
    func(...arg)
    opDebounce.leading = false
    return
  }
  return function(...arg){
    setTimeout(()=>{
      func(...arg)
    },delay)
  }
}