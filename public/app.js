console.log('Client is working');

//load the page
window.addEventListener("load", function(){

    let feed = document.querySelector("#feed");

    //fetch the messages from the server side
    fetch('/messages')
    .then(response => {
      return response.json()
    })
    .then(data => {
      //Step 7. Add messages to the page
    console.log(data);

    //create p for each messages
    let messages = data.data;
    console.log(messages);
    for (let i=0; i<messages.length; i++){
        let message = messages[i].message;
        console.log(message);
        let newMessage = this.document.createElement("p");
        newMessage.innerHTML= message;

        feed.appendChild(newMessage); 
        }

    })
    .catch(error => {
      console.log(error);
    });

    //event listener for button 

    let msgInput = document.querySelector("#msg-input");
    let button = document.querySelector("#msg-submit");

    button.addEventListener("click", function(){
        console.log("button clicked");

        let msgValue = msgInput.value;
        console.log(msgValue);

        //create object to send
        let msgObject = {
            message: msgValue
        }
        console.log(msgObject)


        //stringyfy data
        let msgObjectJSON = JSON.stringify(msgObject);
        console.log(msgObjectJSON);

        //create POST request
        fetch("/new-message", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: msgObjectJSON
        })

        .then(response => {
      return response.json()
    })
    .then(data => {
      //Do something with the data when it comes back from the server
      let newMsg = document.createElement("p");
      newMsg.innerHTML = data.message;
      feed.appendChild(newMsg);
    })
    .catch(error => {
      console.log(error);
    });
    })

})
