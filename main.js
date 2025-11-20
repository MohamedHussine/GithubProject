//variables
let theInput = document.querySelector(".get-repos input");
let getButton = document.querySelector(".repos-button");
let respsDate = document.querySelector(".repos-date");
getButton.onclick = function(){
    getDate();

}


function getDate(){
    if(theInput.value == ''){
        respsDate.innerHTML = "<span>Please Write Response Date.<span>";
    }else{
        
        fetch(`https://api.github.com/users/${theInput.value}/repos`)
        .then(
            (response)=>{return response.json();}
        )
        .then(
            (date)=>{
                respsDate.innerHTML = '';
                date.forEach(element => {
                    let mainDiv = document.createElement("div");
                    let mainDivText = document.createTextNode(element.name);
                    mainDiv.appendChild(mainDivText);
                    let mainUrl = document.createElement("a");
                    let mainUrlText = document.createTextNode("Visit");
                    mainUrl.appendChild(mainUrlText);
                    mainUrl.href = `https://github.com/${theInput.value}/${element.name}`;
                    mainUrl.setAttribute("target","_blank");
                    let spanStars = document.createElement('span');
                    let spanText = document.createTextNode(`Stars ${element.stargazers_count}`);
                    spanStars.appendChild(spanText);
                    mainDiv.appendChild(mainUrl);
                    mainDiv.appendChild(spanStars);
                    mainDiv.className = 'div-box';
                    respsDate.appendChild(mainDiv);
                    
                });

            }
        );
        
    }

}