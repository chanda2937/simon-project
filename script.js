let gameSq=[];
let userSq=[];

let btns=["yellow","red","green","blue"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;

        levelUp();
    }
});
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },100);


}
function levelUp(){
    userSq=[];
    level++;
    h2.innerText=`Level ${level}`;

    //random btn choose
    let randomIdx=Math.floor(Math.random()*4);
    let randcolor=btns[randomIdx];
    let randombtn=document.querySelector(`.${randcolor}`);
    gameSq.push(randcolor);
    btnflash(randombtn);

}
function checkAns(idx){
    
    if(userSq[idx]==gameSq[idx]){
        if(userSq.length==gameSq.length){
            setTimeout(levelUp,1000);
        }
        
        
    }else{
        h2.innerHTML=`GameOver! Your Score was <b>${level}</b> <br>Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}
function btnpress(){
    let btn=this;
    btnflash(btn);

    let usercolor=btn.getAttribute("id");
    userSq.push(usercolor);
    
    checkAns(userSq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);

}
function reset(){
    started=false;
    gameSq=[];
    userSq=[];
    level=0;
}
