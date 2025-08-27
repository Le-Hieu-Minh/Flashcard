import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { getDecks } from "../../Service/DecksService";
import './decks.scss'


function Decks() {
  const [dataDecks, setDataDecks] = useState([]);
  useEffect(() => {
    const fetchApi = async () => {
      const data = await getDecks();
      setDataDecks(data)
    }
    fetchApi();
  }, []);

  console.log(dataDecks);

  return (
    <>
      <div className="table_decks">
        <h2>Danh sách chủ đề ôn luyện</h2>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Tên chủ đề</th>
              <th>các chủ đề ôn luyện</th>
            </tr>
          </thead>
          <tbody>
            {dataDecks.map(item => {
              return (

                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td><NavLink to={'/flashcards/' + item.id}>Ôn Luyện</NavLink></td>
                </tr>

              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )

}
export default Decks;