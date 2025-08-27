import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Cookies from 'js-cookie';
import { useEffect } from "react";
import { checkLogin } from "../../action/login";

function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLogin = useSelector(state => state.LoginReducer);
  useEffect(() => {
    Cookies.remove('id');
    Cookies.remove('fullName');
    Cookies.remove('email');
    Cookies.remove('password');
    Cookies.remove('token');

    dispatch(checkLogin(false))
    navigate('/login');
  }, [isLogin, dispatch, navigate])
  return (
    <>

    </>
  )

}
export default Logout;