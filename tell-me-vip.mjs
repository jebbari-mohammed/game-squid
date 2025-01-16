import { readFile } from 'node:fs/promises';
import { readdir } from 'node:fs/promises';
import { writeFile } from 'node:fs/promises';
let path = process.argv[2]
let str = ""
let arr = ""

try {
    const files = await readdir(path);
    for (const file of files) {
        str = path + "/" + file
        let text = await readFile(str, { encoding: 'utf8' })
        if (text[14] === "y") {
            arr += file + "\n"
        }

    }
    if (arr.length === 0) {
        return
    }
    let splited = arr.split('\n')
    
    for (let i = 0; i<splited.length;i++){
        let fullname = splited[i].split('.')[0]
        // console.log(fullname);
        
        let lastname = fullname.split('_')[1]
        let firstname = fullname.split('_')[0]
        if (i!=splited.length-1){
            splited[i] = lastname + " " + firstname + "\n"
        }
        
    }
    splited.sort()
    for (let i = 0; i<splited.length;i++){
        splited[i] = i+1 + ". " + splited[i]
    }
    if (splited.length!==0){
        writeFile('vip.txt', splited)
    }
    
} catch (err) {
    console.error(err);
} 