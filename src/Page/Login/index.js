import Cookies from 'js-cookie';
import { getLogin } from '../../Service/LoginService';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { checkLogin } from '../../action/login';
import './login.scss';

function Login() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(e);

    const email = e.target[0].value;
    const password = e.target[1].value;

    const result = await getLogin(email, password);
    console.log(result);

    if (result.length > 0) {
      Cookies.set('id', result[0].id, { expires: 1 });
      Cookies.set('fullName', result[0].fullName, { expires: 1 });
      Cookies.set('email', result[0].email, { expires: 1 });
      Cookies.set('password', result[0].password, { expires: 1 });
      Cookies.set('token', result[0].token, { expires: 1 });
      dispatch(checkLogin(true));
      navigate('/loginsuccess');
    } else {
      alert('Sai tài khoản hoặc mật khẩu đề nghị nhập lại');
    }
  }

  return (
    <>
      <div className='from_login'>
        <h2 className="title">Login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <input type='email' placeholder='Nhập email' />
          </div>
          <div>
            <input type='password' placeholder='Nhập mật khẩu' />
          </div>

          <button type='submit'>Đăng Nhập</button>

        </form>
      </div>

    </>
  )

}
export default Login;