function fetchTodoById() {
  return fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error("Error during receiving todo", error);
      throw error;
    });
}

function fetchUserById() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error("Error during receiving user", error);
      throw error;
    });
}

let resultToDo;
let resultUser;

Promise.all([fetchTodoById(), fetchUserById()])
  .then((collection) => {
    resultToDo = collection[0];
    resultUser = collection[1];
    console.log("Results from Promise.all.ToDo:", resultToDo);
    console.log("Results from Promise.all.User:", resultUser);
  })
  .catch((error) => console.error("Error in Promise.all", error));

let firstFinished;

Promise.race([fetchTodoById(), fetchUserById()])
  .then((result) => {
    firstResult = result;
    console.log("Results from Promise.race:", firstResult);
  })
  .catch((error) => console.error("Error in Promise.race", error));
