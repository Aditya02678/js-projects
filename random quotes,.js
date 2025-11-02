const quotes=["All that glitters is not gold.	",

    "All the world’s a stage, and all the men and women merely players.",

    "Ask not what your country can do for you; ask what you can do for your country.	",
    "Ask, and it shall be given you; seek, and you shall find.	",
    
    "Eighty percent of success is showing up.	",
    "Elementary, my dear Watson.	",

    
    "For those to whom much is given, much is required.",
    "Frankly, my dear, I don't give a damn.	",

    
    "Genius is one percent inspiration and ninety-nine percent perspiration.	",
    "Go ahead, make my day.	",

    
    "He travels the fastest who travels alone.	",
    "Hell has no fury like a woman scorned.	",



    
    "Hell is other people.	",
    "Houston, we have a problem.	",


    
    "I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by the content of their character.	",
    "I have always depended on the kindness of strangers.	",

    
    "I love the smell of napalm in the morning.	",
    "If at first you don’t succeed, try, try again.	",

    
    "If you want something done right, do it yourself.	",
    "If you want something said, ask a man; if you want something done, ask a woman.	",

]


const quote= document.querySelector("h1");
const button= document.querySelector("button");


button.addEventListener('click' ,()=>{

const index=Math.floor(Math.random()*20)

quote.textContent=quotes[index];


    
})