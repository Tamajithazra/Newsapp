import React, { Component } from 'react'
export class NewsItem extends Component {
  render() {
    const {title,description,imgurl,newsurl}= this.props;
    return (
      <div>
          <div className="card" style={{width: "18rem"}}>
                <img src={imgurl||"/logo192.png"}onError={(e)=>{e.target.src="logo192.png"}} className="card-img-top" alt="..."/>
                <div className="card-body">
                  <h5 className="card-title">{title}...</h5>
                  <p className="card-text">{description}...</p>
                  <a href={newsurl} rel="noreferrer" target="_blank"className="btn btn-primary">Details</a>
                </div>
          </div>
      </div>
    )
  }
}

export default NewsItem
