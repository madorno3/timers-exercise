

function countDown(num){
    let timer;
    function callback(x){
        if (num > 0){
        console.log(num--);
        return num;
        } else {
            console.log("DONE!")
            clearInterval(timer)
        }   
    }
    timer = setInterval(callback,1000)
}
countDown(4);

randomGame

function randomGame(){
    let timer;
    function randomNum(){
    let counter;
    let random = Math.random()
    random++
    if(random > .75) {
        clearInterval(timer);
        console.log(counter);
    }
}
    
    timer = setInterval(randomNum,3000);
}
randomGame();
