import React, { Component } from 'react'
export class CounterApp extends Component {
state = { count: 0 };
increment = () => {
this.setState({ count: this.state.count + 1 });
};
reset = () => {
this.setState({ count: this.state.count =0 });
};
decrement = () => {
if(this.state.count >0)
this.setState({ count: this.state.count -1 });
};
render() {
return (
<div><h1>Counter {this.state.count}</h1>
<button onClick={this.decrement}>Decrement</button>
<button onClick={this.reset}>Reset</button>
<button onClick={this.decrement}>Decrement</button>
</div>
)
}
}
export default CounterApp;