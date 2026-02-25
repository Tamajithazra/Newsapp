import React, { Component } from 'react'


export class Navbar extends Component {
  render() {
    return (
    <>
    <nav className="navbar  navbar-dark bg-primary">
    {/*Toggle Button*/}
    <button
     className="navbar-toggler"
     data-bs-toggle="offcanvas"
     data-bs-target="#sidemenu">
    <span className="navbar-toggler-icon"></span>
    </button>
    {/*sidebar*/}
    <div className="offcanvas offcanvas-start text-bg-light" id="sidemenu" tabIndex="-1">
        {/*Header (optional nut recommended)*/}
        <div className="offcanvas-header">
          <h5 className="offcanvas-title">Menu</h5>
          <button type="button" 
              className='btn-close'
              data-bs-dismiss="offcanvas"
          ></button>
        </div>
        <div className='offcanvas-body'>
          <ul className="navbar-nav">
              <li className="nav-item"><a className='nav-link text-dark'>entertainment</a></li>
              <li className="nav-item"><a className='nav-link text-dark'>business</a></li>
              <li className="nav-item"><a className='nav-link text-dark'>general</a></li>
              <li className="nav-item"><a className='nav-link text-dark'>health</a></li>
              <li className="nav-item"><a className='nav-link text-dark'>science</a></li>
              <li className="nav-item"><a className='nav-link text-dark'>sports</a></li>
              <li className="nav-item"><a className='nav-link text-dark'>technology</a></li>
          </ul>
        </div>
    </div>
    <a className="navbar-brand" href="/">
      News Monkey
    </a>
     <form className="d-flex mx-auto w-50" role="search">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <button className="btn btn-success" type="submit">
          Search
        </button>
      </form>
    <ul className="navbar-nav d-flex flex-row align-items-center gap-5">
        <li className="nav-item">
          <a className="nav-link active" href="/">
            Home
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="/">
            Link
          </a>
        </li>
         <li className="nav-item">
          <a className="nav-link" href="/">
            Important News
          </a>
        </li>
      </ul>
</nav>
    </>
    )
  }
}

export default Navbar
