import { Link, NavLink, Outlet } from "react-router-dom";
import './layoutdefault.scss';
import Cookies from 'js-cookie';
import { useSelector } from 'react-redux';


function LayoutDefault() {
  const token = Cookies.get('token');
  const isLogin = useSelector(state => state.LoginReducer);//React tự re-render layout theo isLogin trong Redux.
  console.log(isLogin);

  return (
    <>
      <div className="layout__default">
        <header className="layout__default--header">

          <div className="layout__default--logo">
            <Link to="/" >
              FlashCart
            </Link>
          </div>


          <div className="menu">
            <ul className="menu__item">
              <li>
                <NavLink to="/" >Home</NavLink>
              </li>

              {token &&
                <>
                  <li>
                    <NavLink to="/loginsuccess" >LoginSuccess</NavLink>
                  </li>
                  <li>
                    <NavLink to="/decks" >Decks</NavLink>
                  </li>
                  <li>
                    <NavLink to="/reviewsessions" >History</NavLink>
                  </li>
                </>
              }
            </ul>
          </div>

          <div className="menu">
            <ul className="menu__item">
              {token ? (
                <>
                  <li>
                    <NavLink to="/logout"  >Logout</NavLink>
                  </li>
                </>) : (
                <>
                  <li>
                    <NavLink to="/login" >Login</NavLink>
                  </li>
                  <li>
                    <NavLink to="/register" >Register</NavLink>
                  </li>
                </>)}
            </ul>
          </div>

        </header>
        <main className="layout__default--main">
          <Outlet />
        </main>

        <footer className="layout__default--footer">
          Copyright Le Minh Hieu 😗😗😗
        </footer>
      </div>
    </>
  );
}
export default LayoutDefault;