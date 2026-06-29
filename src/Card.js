import React, { Component } from 'react';

const Card=(props)=> {
    const {id,name,email} = props;
    
        return(
            <div>
                <img 
                    alt={`${props.name}'s robot`} 
                    src={`https://robohash.org/${props.name}?200x200`}
                />
                <br/>
                <h2>{props.name}</h2>
                <br/>
                <p>{props.email}</p>
            </div>
        );
    
}
export default Card;