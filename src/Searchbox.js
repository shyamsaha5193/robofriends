import React from 'react';
import './Searchbox.css';
const Searchbox=({searchfield,searchChange})=>
{
	return(
		<div>
		       <input type='search' id ='searchfield' placeholder='search a robot' onChange = {searchChange} />
		       <button id = 'btn1'>🔍</button>
		</div>
		);
}
export default Searchbox;