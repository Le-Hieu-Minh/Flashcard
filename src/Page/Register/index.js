import { useNavigate } from "react-router-dom";
import generateToken from "../../helper/generateToken";
import { checkRegister, postRegister } from "../../Service/RegisterService";
import './register.scss';

function Resgister() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(e);

    const fullName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;
    const token = generateToken();

    const option = {
      fullName,
      email,
      password,
      token
    }

    const checkRegis = await checkRegister(email);
    if (checkRegis.length > 0) {
      alert('Tài khoản Đăng ký đã tồn tại!!');
    } else {
      const postRegis = await postRegister(option);
      if (postRegis) {
        navigate('/login');
        alert('Đăng ký thành công');
      } else {
        alert('Đăng ký thất bại');
      }
    }

  }

  return (
    <>
      <div className='from_register'>
        <h2 className="title">Register</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <input type='text' placeholder='Nhập fullname' required />
          </div>
          <div>
            <input type='email' placeholder='Nhập email' required />
          </div>
          <div>
            <input type='password' placeholder='Nhập mật khẩu' required />
          </div>
          <button type='submit'> Đăng Ký</button>
        </form>
      </div>
    </>
  )

}
export default Resgister;