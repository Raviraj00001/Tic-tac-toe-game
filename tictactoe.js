let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let turn0=true;  //player X
// let turnX=true;
//2d array
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let draw=0;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const checkdraw=()=>{
     msg.innerText="This is draw";
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const resetGame=()=>{
   turn0=true;
   enableBoxes();
   msgContainer.classList.add("hide");
   draw=0;
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        // console.log("box was clicked");
       
        draw++;
        if(turn0){
            box.innerText="0";
            turn0=false;
        }else{
             box.innerText="X";
             turn0=true;
        }
        box.disabled=true;
       let iswin= checkWinner();
         if(draw==9 &&!iswin){
            checkdraw();
        }
    })
    
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner=(winner)=>{
    msg.innerText=`Congr,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    draw=0;
    disableBoxes();
    
}
 const checkWinner=()=>{
    for(let pattern of winPatterns){
        // console.log(pattern);
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val==pos3Val){
                // console.log("winner");
                showWinner(pos1Val);
                return true
            }
        }
    }
    return false;
 };
 newGameBtn.addEventListener("click",resetGame);
 resetbtn.addEventListener("click",resetGame);