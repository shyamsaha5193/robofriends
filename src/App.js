import React,{Component} from 'react';
import Cardlist from './Cardlist';
import {robots} from './robots';
import Searchbox from './Searchbox';
import './App.css';
import Scroll from './Scroll';



class App extends Component{
	constructor(){
		super();
		this.state={
			robots:[],
			searchfield:''
		}

	}
	componentDidMount()
	{
			fetch('https://jsonplaceholder.typicode.com/users').then(response=>{
				return response.json();
			}).then(users=>{
				this.setState({robots:users});
			
			});
	}
		
	onSearchChange = (event) => {
    this.setState({
      searchfield: event.target.value
    });
  };
	
	render(){
		const filteredrobots = this.state.robots.filter((robot) => {
      return robot.name
        .toLowerCase()
        .includes(this.state.searchfield.toLowerCase());
    });
    if(robots.length===0){
    	return (<h1>loading</h1>);
    }
    else{
    	return (
			<div className='textcenter'>
			<h1>Robofriends</h1>
			<Searchbox searchChange={this.onSearchChange}/>	
			<Scroll>
			<Cardlist robots={filteredrobots} />
			</Scroll>
			</div>
			);
    }
		
	}
}
	

export default App;