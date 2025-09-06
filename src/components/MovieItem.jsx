import React from 'react'

const MovieItem = ({Title,Year,Poster}) => {
    console.log(Title);
    return(
    
  
    <div className="card ">
      <div className="card-image" >
        <img src={Poster} alt="" id='img' />
        {/* <span className="card-title">{Title.slice(0,20)}</span> */}
      </div>
      <div className="p">
      <p className='Year'>{Year}</p>
     
    
     <h3 id='h3'>{Title.slice(0,20)}</h3>
      </div>
        
     
    </div>
 
  );
}

export default MovieItem
