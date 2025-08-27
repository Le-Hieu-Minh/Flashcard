import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { getDecks } from "../../Service/DecksService";
import { getReviewSessionsByUserId } from "../../Service/ReviewSessionService";
import Cookies from 'js-cookie';
import './reviewsession_history.scss';

function ReviewSessions() {
  const [dataDecks, setDataDecks] = useState([]);
  const [dataSession, setSession] = useState([]);
  const UserId = parseInt(Cookies.get('id'));


  useEffect(() => {
    const fetchApi = async () => {
      const Deck = await getDecks();
      const Session = await getReviewSessionsByUserId(UserId);
      setDataDecks(Deck);
      setSession(Session);
    }
    fetchApi();
  }, [UserId]);

  console.log(dataDecks);
  console.log(dataSession);

  const selectSesion = [];
  for (let i = 0; i < dataSession.length; i++) {
    selectSesion.push({
      ...dataDecks.find(item => item.id === dataSession[i].deckId),
      ...dataSession[i]
    });
  }
  console.log(selectSesion);


  return (
    <>
      <div className="table_history">
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Tên chủ đề</th>
              <th>Thời gian làm</th>
              <th>Kết quả</th>
            </tr>
          </thead>
          <tbody>
            {selectSesion.map((item, index) => {
              return (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.timestamp}</td>
                  <td><NavLink to={'/reviewanswers/' + (index + 1)}>Xem chi tiết</NavLink></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  )

}
export default ReviewSessions;