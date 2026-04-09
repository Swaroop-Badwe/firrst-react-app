import { Component,React } from "react" ;
 class Hellojoe extends Component{
    constructor() {
        super();
        this.state = {
            count: 0
        };
    }

    // Increment function
    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };
    reset=()=>{
        this.setState({count:0})
    }

    render() {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Counter: {this.state.count}</h2>
                <button 
                    onClick={this.increment} 
                    style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
                >
                    ➕ Increment
                </button>
                <br/>
                <br/>
                

                <button 
                    onClick={this.reset} 
                    style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
                >
                    Reset
                </button>
            </div>
        );
    }
 }
