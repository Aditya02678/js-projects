const body=document.querySelector('body')


body.addEventListener('click',(e)=>{

    console.log(e.clientX,e.clientY)


    const circleElemnt =  document.createElement('div')
    circleElemnt.classList.add('circle')

    const content =[ "Namaste", "Hola","Bonjour","Hallo","Ciao","Olá","Jambo"]


circleElemnt.textContent=content[Math.floor(Math.random()*7)]

    const color=["red","yelow","blue","pink","brown","gray" ,"yellow","orange","green"]


    circleElemnt.style.backgroundColor=color[Math.floor(Math.random()*9)]


    circleElemnt.style.top= `${e.clientY-25}px`
    circleElemnt.style.left= `${e.clientX-25}px`
 
    body.append(circleElemnt)


    setTimeout(()=>{

        circleElemnt.remove()


    },5000)

})