function cutFirst(str){
  str = str.slice(2)
  return str
}
function cutLast(str){
  str = str.slice(0,str.length-2)
  return str
}
function cutFirstLast(str){
  str = cutFirst(str)
  str = cutLast(str)
  return str
}
function keepFirst(str){
  str = str.slice(0,2)
  return str
}
function keepLast(str){
  str = str.slice(str.length-2)
  return str
}
function keepFirstLast(str){
  if (str.length===2){
    return keepFirst(str)
  }
  str = keepFirst(str) + keepLast(str)
  return str
}