const form=document.querySelector("form")

form.addEventListener('submit',(e)=>{


    e.preventDefault()


    const answer={
    q1:"Sachin Tendulakar",
    q2:"West Indies",
    q3:"Twice",
    q4:"10",
    q5:"Australia",



    }


const data = new FormData(form);
let finalScore=0;

for(let [name,value] of data.entries()){


    console.log(name,value)
if(answer[name]==value)
    finalScore++






}


document.getElementById('out').textContent=`your score is ${finalScore} out of 5`

form.reset()

})