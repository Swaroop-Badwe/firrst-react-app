import './App.css';

function App() { 
  return (
   <div >
    <button>click me</button>
     var a= document.getElementByTagname("button");
     addEventlistner("onclick",clickMe())
     var count=0;
     function clickMe(){
      count= count+1
      return count;
     }
    </div>
  );
}

export default App;
