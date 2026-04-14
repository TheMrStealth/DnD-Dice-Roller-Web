const dieTypeElement = document.getElementById("dieType");
const dieNumElement = document.getElementById("dieNum");
const resultTxt = document.getElementById("resultTxt");

function rollDice() {
    var type = dieTypeElement.value;
    var num = dieNumElement.value;
    console.log(type+" "+num);
    var sum = 0;
    var result = "";
    for (let i = 0; i < num; i++) {
        if (i % 4 == 0 && i != 0) {
            result += "\n";
        }
        let n = Math.floor(Math.random() * type) + 1;
        result += n+" ";
        sum += n;
    }
    console.log(result);
    console.log(sum);
    resultTxt.innerHTML = result+"<br>Sum:"+sum;
}