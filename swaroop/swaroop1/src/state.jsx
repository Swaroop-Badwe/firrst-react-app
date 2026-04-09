import React, { Component } from 'react';

 class State1 extends Component{
    constructor(){
        super();
        this.state={
            domain :"learner ",
            but: "red"
        }
    }

    changeState=()=>{
            this.setState({
                domain:"working rpofessional",
                but:"blue"
            })
    }
    render(){
        return(
            <>
            <h1>  Hi i am swaroop and i am a {this.state.domain}bef</h1>
            <button onClick={this.changeState}  style={{ backgroundColor: this.state.but, color: 'white', padding: '10px', border: 'none' }}
        >change state</button>
            </>
        )
    }
 }
 export default State1;
 


