async function fetchTodoById() {
  try {
    const resultToDoById = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );
    const data = await resultToDoById.json();
    return data;
  } catch (error) {
    console.error("Error during receiving user", error);
    throw error;
  }
}

async function fetchUserById() {
  try {
    const resultUserById = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );
    const data = await resultUserById.json();
    return data;
  } catch (error) {
    console.error("Error during receiving user", error);
    throw error;
  }
}

let resultTodo;
let resultUser;

async function promiseAll() {
  try {
    const promiseAll = await Promise.all([fetchTodoById(), fetchUserById()]);
    resultTodo = promiseAll[0];
    resultUser = promiseAll[1];
    console.log("Result of Promise.all:", promiseAll);
  } catch (error) {
    console.error("Error in promiseAll:", error);
  }
}

await promiseAll();

let firstFinished;

async function resultPromiseRace() {
  try {
    const promiseRace = await Promise.race([fetchTodoById(), fetchUserById()]);
    firstFinished = promiseRace;
    console.log("Result of Promise.race:", firstFinished);
  } catch (error) {
    console.log("Error in Promise.race", error);
  }
}

await resultPromiseRace();
