let boxes=document.querySelectorAll(".box")
let resetbtn=document.querySelector("#reset-btn")
let newgamebtn=document.querySelector("#new-btn")
let msgcontainer=document.querySelector(".msg-container")
let msg=document.querySelector("#msg")

let turnO=true //playeX,playerO
const winpatterns=[ 
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked")
        if(turnO===true){ //playerO
            box.innerText="O"
            turnO=false;
        }else{   //playerX
            box.innerText="x"
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    })
});
const disableboxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
const enableboxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showwinner=(winner)=>{
    msg.innerText=`Congrats,Winner is ${winner}`
    msgcontainer.classList.remove("hide")
    disableboxes();
}
const checkwinner=()=>{
    for( let pattern of winpatterns){
        // console.log(pattern[0],pattern[1],pattern[2]);
          let pos1val=boxes[pattern[0]].innerText
          let pos2val=boxes[pattern[1]].innerText
          let pos3val=boxes[pattern[2]].innerText
        if(pos1val!=="" && pos2val!=="" && pos3val!==""){
            if(pos1val===pos2val&&pos1val==pos3val){
                console.log(pos1val," is winner ")
                showwinner(pos1val)
            }
        }
    }
}
const resetgame=()=>{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide")
}
newgamebtn.addEventListener("click",resetgame)
resetbtn.addEventListener("click",resetgame)
