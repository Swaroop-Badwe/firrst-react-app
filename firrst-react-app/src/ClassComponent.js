import {react,Component } from "react";
// by extenting to component we convert js class to a react class component
class ClassComponent extends Component{
 constructor()
{
    super();
  //  this.state
}    render(){
         return <h1>Output from ClassComponent!!!</h1>
    }
}
export default ClassComponent;