/* JSON braucht man, weil Local Storage nur Strings speichern kann.
stringify macht aus deinem Array einen String.
parse macht daraus wieder ein Array. */

let myData = ['Banana','not Banana', 'Apple'];

function init(){
    getFromLocalStorage();
    render()
}



function saveData(){
    let inputRef = document.getElementById('data_input');

    if(inputRef.value != ""){
        myData.push(inputRef.value);
    }

    saveToLocalStorage();

    render();
    inputRef.value = "";
}


function saveToLocalStorage(){
    localStorage.setItem("myData", JSON.stringify(myData));
}


function getFromLocalStorage() {
    let myArr = JSON.parse(localStorage.getItem("myData"));
    if(null != myArr){
        myData = myArr;
    }
}

/* Weil localStorage.getItem("myData")
null zurückgibt, wenn noch nichts gespeichert wurde.
Die Abfrage verhindert also, dass ich ein leeres oder 
nicht vorhandenes Ergebnis verarbeitest. */


function render(){
    let contentRef = document.getElementById('content');
    contentRef.innerHTML = "";

    for (let index = 0; index < myData.length; index++) {
        contentRef.innerHTML += `<p>${myData[index]}</p>`
    }
}