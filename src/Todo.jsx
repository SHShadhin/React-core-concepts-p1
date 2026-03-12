// export default function ToDo({task, isDone}) {
//   return (
//     <li>Task: {task} { isDone}</li>
//   )
// }

// export default function ToDo({task, isDone}) {
//   if (isDone) {
//     return <li>Done: {task} </li>
//   } else {
//     return <li>Pending: {task}</li>
//   }
// }

// export default function ToDo({ task, isDone, time = 0 }) {
//   if (isDone) {
//     return <li>Done: {task} Duration: {time} </li>;
//   }
//   return <li>Todo : {task}</li>
// }




//conditional rendering 3 ternary
// condition ? true : false;

// export default function ToDo({ task, isDone, time = 0 }) {
//   return isDone ? <li>Done: {task} time = {time} </li> : <li>Not Done : {task} </li>
// }


// // conditional rendering 4 &&

// export default function ToDo({ task, isDone, time = 0 }) {
//   return isDone && <li>Done {task} time={time} </li> //  isDone true হলে পরের অংশ দেখাবে।
// }



// conditional rendering 5 ||

// export default function ToDo({ task, isDone, time = 0 }) {
//   return isDone || <li>Not Done {task} time={time} </li> //  isDone false হলে পরের অংশ দেখাবে।
// }



// conditional rendering 6 use variable;

export default function ToDo({ task, isDone, time }) {
  let listItem;
  // const diplayTime = time ? time : 100; // jodi time set kora thake tahole oi time dekhabe r nahole 100 dekhabe.
  if (isDone) {
    // listItem = <li>Done: {task} time={diplayTime} </li>
    listItem = (
      <li>Done: {task} { time ? 'I am done' : 'Not done yet'}</li>);
  } else {
    listItem = <li>Pending: {task}</li>
  }
  return listItem;
}