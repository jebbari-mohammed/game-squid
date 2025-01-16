function ionOut(str) {
  let splited = str.split(' ')
  let arr = []
  for (let i = 0; i < splited.length; i++) {
    if (splited[i] === remouveion(splited[i])) {
      continue
    } else {
      arr.push(remouveion(splited[i]))
    }
  }
  return arr
}
function remouveion(str) {
  let newstr = ""
  for (let i = 0; i < str.length; i++) {
    newstr = newstr + str[i]
    if (i + 3 <= str.length - 1 && str[i] === "t" && str[i + 1] === "i" && str[i + 2] === "o" && str[i + 3] === "n") {
      // newstr += str[i]
      break
    }
  }
  return newstr
}