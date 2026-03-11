function changeColor(color) {

    const div = document.getElementById("MyId");
    const paragraphs = div.querySelectorAll(".parag");

    for (let i = 0; i < paragraphs.length; i++) {
       paragraphs[i].classList.remove("red", "blue", "green");
        paragraphs[i].classList.add(color);
    }

}



  function toggleTheme() {
        const body = document.body;
        body.classList.toggle("dark-theme");
        body.classList.toggle("light-theme");
    }



    function toggleDiv() {
    const div = document.getElementById("myDiv");
    div.classList.toggle("hidden"); 
}



const tabTexts = ["FIRST TAB", "SECOND TAB", "THIRD TAB"];

function showTab(index) {
    document.getElementById('display').innerText = tabTexts[index];
    const buttons = document.getElementsByClassName('tab-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    buttons[index].classList.add('active');
}




function toggleColor(item) {
    if (item.classList.contains('selected')) {
        item.classList.remove('selected'); 
    } else {
        item.classList.add('selected'); 
    }
}

const items = document.getElementById('objectList').getElementsByTagName('li');


for (let i = 0; i < items.length; i++) {
    items[i].onclick = function() {
        toggleColor(this);
    };
}