import
React from 'react';
class MyComponent extends React.Component {
    state = {
        name: 'tiep04',
        address: 'hp',
        age: 19
    };
    render() {
        return (
            <div>
                My name is {this.state.name} and Im from {this.state.address}
            </div>
        );
    }
}
export default MyComponent;