import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
export default class News extends Component {
  static defaultProps={
    country:'in',
    pagesize: 6 
  }
  static propTypes={
    country: PropTypes.string,
    pagesize: PropTypes.number
  }
  constructor(){
    super();
    this.state={
      articles: [],
      loading : false,
      page: 1,
      totalResults: 0,
      pagesize: 0
    };
  }
  async componentDidMount(){
    
    let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=sports&apiKey=f6575eb4962544bb8b7546d63f12d001&page=1&pagesize=${this.props.pagesize}`;
    this.setState({loading: true})
    let data= await fetch(url);
    {/*the http response is stored in data variable*/}
    let parsedata=await data.json();
    {/*then we converting the http response into json output*/}
    console.log(parsedata);
    this.setState({
      articles:parsedata.articles,
      totalResults: parsedata.totalResults,
      pagesize: this.props.pagesize,
      loading: false
    });
  }
  onclickPervious=async()=>{
      
      let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=sports&apiKey=f6575eb4962544bb8b7546d63f12d001&page=${this.state.page-1}&pagesize=${this.props.pagesize}`;
      this.setState({loading: true});
      let data= await fetch(url);
      let parsedata=await data.json();
      this.setState({loading: false});
      this.setState({
        articles : parsedata.articles,
        page : this.state.page-1,

      })
  }
  onclickNext=async()=>{
   
    let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=sports&apiKey=f6575eb4962544bb8b7546d63f12d001&page=${this.state.page+1}&pagesize=${this.props.pagesize}`;
    this.setState({loading: true});
    let data=await fetch(url);
    let parsedata=await data.json();
    this.setState({loading: false});
    this.setState({
      articles : parsedata.articles, 
      page: this.state.page+1
    }) 
  }
  render() {
    
    return (
      <>
      <div className="container my-3">
        <h2 className="text-center">NewsMonkey-Top HeadLines</h2>
        {this.state.loading && <Spinner/>}
        <div className="row my-3">
         {!this.state.loading && this.state.articles.map((article,index)=>(
          <div className='col-md-4' key={index}>
                <NewsItem 
                    title={article.title?article.title.slice(0,70):" "}
                    description={article.description?article.description.slice(0,50):" "}
                    imgurl={article.urlToImage}
                    newsurl={article.url}
                />
          </div>
         ))}
         </div>
      </div>
      <div className="container d-flex justify-content-between">
            <button disabled={this.state.page<=1} type="button" className="btn btn-primary" onClick={this.onclickPervious}>&larr; Previous</button>
            <button disabled={this.state.page>=Math.ceil(this.state.totalResults/this.state.pagesize)} type="button" className="btn btn-primary" onClick={this.onclickNext}>Next &rarr;</button>
        </div>
      </>
    )
  }
}
