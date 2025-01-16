const escapeStr = `\\` + `\`` + `/` + `"` + `'`
const arr = [4,"2"]
Object.freeze(arr)
const obj = {
  str : "jebbari",
  num : 7,
  bool : true,
undef :undefined ,
}
const nested = {
    arr : [4,undefined,"2"],
    obj : {
        str : "jebbari",
        num : 7,
        bool : true,
    }
}
Object.freeze(nested)
Object.freeze(nested.obj)
Object.freeze(nested.arr)