let gameS=[];
let userS=[];
let btns=["green","red","purple","yellow"];
 let started=false;
let level=0;
document.addEventListener("keypress",function(){
  if(started==false){
    console.log("you pressed a key");
  started=true;
  }
});

function flash(){
  flash.classList.add("flash");
  setTimeout(function(){
    flash.classList.remove("flash");
  },250);  
}
function userflash(){
  flash.classList.add("flash");
  setTimeout(function(){
    flash.classList.remove("flash");
  },250);  
}

function levelup(){
  userS=[];
  level++
  let h2=document.querySelector("h2");
  h2.textContent=`Level ${level}`;
  let random=Math.floor(Math.random()*3);
  let randomColor=btns[random];
  
  let randomDiv=document.querySelector(`.${randomColor}`);
  gameS.push(randomColor);

  flash(randomDiv);
}

function checkanswer(idx){
  
  if(userS[idx]==gameS[idx]){
    if(userS.length==gameS.length){
     setTimeout(levelup, 1000);
    }
    console.log("same value");
  } else {
    h2.innerHTML=`Game Over! Your score is <B>${level}</B> <br> Press any key to restart`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
      document.querySelector("body").style.backgroundColor="white";
    }, 1000);
    restart();
  }
}


function btnPressed(){
  console.log(this);
  let btns=this;
  userflash(btns); 
  usercolor= btns.getAttribute("id");
  userS.push(usercolor);


  checkanswer(idx=userS.length-1);
}

  let allBtns=document.querySelectorAll(".btn");
       for(btn of allBtns){
        btn.addEventListener("click",btnPressed);
       }
function restart(){
  level=0;
  gameS=[];
  userS=[];
  started=false;
}       
             