//Data
let messages = [
  {
    message: "This is the first message"
  },
  {
    message: "This is the second message"
  }
];

//Set up a server
let express = require('express');
let app = express();

//Serve a public folder
app.use(express.static('public'));
app.use(express.json()); //parse json data back

//Start a server
let port = 3000;
app.listen(port, () => {
  console.log(`Server is listening on localhost: ${port}`);
});

//routes
app.get("/messages", function(request, response){
  // send data as object
  let messagesData = {
    data:messages
  }
  response.json(messagesData);

})


//post route
app.post('/new-message', (request, response) => {
  console.log(request.body);

  let message = request.body;

  messages.push(message);
  console.log(messages);

  //send message back to client
  response.json(message);
});


//git init- initialize repo
//track files
//commit files
//push to github (upload)
