// Logoin to fill the table
const showPasswords = () => {
    let tb = document.querySelector("table")
    let data = localStorage.getItem("passwords")
    if (data == null || JSON.parse(data).length == 0) {
        tb.innerHTML = "NO data to show"
    } else {
        tb.innerHTML = `<tr>
                <th>website</th>
                <th>username</th>
                <th>password</th>
                <th>acctions</th>
            </tr>`

        let arr = JSON.parse(data)
        for (let index = 0; index < arr.length; index++) {
            const element = arr[index]
            str = `<td>
                       ${element.website}
                       <img src="copy.svg" alt="Copy" onclick="copyToClipboard('${element.website}')" style="width:26px; height:26px; cursor:pointer; margin-left:8px;" />
                   </td>

                   <td>
                       ${element.username}
                       <img src="copy.svg" alt="Copy" onclick="copyToClipboard('${element.username}')" style="width:26px; height:26px; cursor:pointer; margin-left:8px;" />
                   </td>

                   <td>
                       ${maskPassword(element.password)}
                       <img src="copy.svg" alt="Copy" onclick="copyToClipboard('${element.password}')" style="width:26px; height:26px; cursor:pointer; margin-left:8px;" />
                   </td>

                    <td> <button onclick="deletePassword('${element.website}') " ">delete</button> </td>
              </tr>`
            tb.innerHTML = tb.innerHTML + str
        }

    }
}

// TO Delete 
const deletePassword = (website) => {
    let data = localStorage.getItem("passwords")
    let arr = JSON.parse(data)

    arrUpdate = arr.filter((e) => {
        return e.website != website
    })
    localStorage.setItem("passwords", JSON.stringify(arrUpdate))
    showPasswords()
}



console.log("hello")

showPasswords()

document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault()
    console.log("click")
    console.log(username.value, password.value)
    let passwords = localStorage.getItem("passwords")
    console.log(passwords)

    if (passwords == null) {
        let json = []
        json.push({ website: website.value, username: username.value, password: password.value })
        alert("Pass Saved successfully")
        localStorage.setItem("passwords", JSON.stringify(json))
    } else {
        let json = JSON.parse(localStorage.getItem("passwords"))
        json.push({ website: website.value, username: username.value, password: password.value })
        alert("Password Saved")
        localStorage.setItem("passwords", JSON.stringify(json))
    }

    showPasswords()
    username.value = ""
    website.value = ""
    password.value = ""

})

// copy function 
 function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(
        ()=>{
            document.getElementById("alert").style.display = "inline"
            setTimeout(()=>{
                document.getElementById("alert").style.display = "none"
            },2000)
        }
    )
}

// mask Password mean showng only start
function maskPassword(pass){
    let str=""
    for(let index = 0;index < pass.length;index++){
        str += "*"
    }
    return str
}
