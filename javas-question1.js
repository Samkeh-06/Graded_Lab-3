document.getElementById("Execute").addEventListener("click",function(event){
    event.preventDefault()

    //getting the element sentence from html page
    let sentence=document.getElementById("sentence").value;

    //replace anything except character a-z, A-Z, 0-9 and a space
    let sentenceWithoutSpecialChar=sentence.replace(/[^a-zA-Z0-9\s]/g,"");
    
    //the sentence is splitted into words
    let words=sentenceWithoutSpecialChar.trim().split(" ");
    document.getElementById("words").innerHTML;
    //let wordsToBeDislayed=`Words: ${words}`
    //document.getElementById("words").innerHTML=wordsToBeDislayed;
    //count the number of word
    let count=words.length;

    //display the words
    //let counted=`Number of Words: ${count}`;
    document.getElementById("count").innerHTML;

    
    document.getElementById("sent-count").value=count;



    //declare a new variable and append to it using a for loop
    //let output="";
    //for (let i = 0; i < words.length; i++) {
        //output+= "<u> "+words[i]+"</u> " ;
          
    //}

    let output_=`Sentence: ${sentence}<br>
    Number of words: ${count}<br>
    Words: <u>${words.join(", ")}</u> `
    //displays the underlined word

    document.getElementById("words").innerHTML=output_;
    
});