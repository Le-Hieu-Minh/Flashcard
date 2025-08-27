import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSession } from "../../Service/ReviewAnswerService";
import Cookies from 'js-cookie';
import './reviewanswer.scss';

function ReviewAnswers() {
  const Params = useParams();
  const UserId = Cookies.get('id');
  const [dataSession, setSession] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const sessionId = parseInt(Params.id);
  useEffect(() => {
    const fetchApi = async () => {
      const Session = await getSession(UserId);
      setSession(Session);

      const found = Session.find((_, index) => (index + 1) === sessionId);
      setSelectedSession(found);
    };

    fetchApi();
  }, [UserId, sessionId]);


  // console.log("Tất cả session:", dataSession);
  // console.log("Session được chọn:", selectedSession);

  return (
    <>
      <div className="review-answers">
        <h2>Trang ReviewAnswers</h2>
        {selectedSession ? (
          <div className="info">
            <p><strong>Deck:</strong> {selectedSession.deckId}</p>
            <p><strong>✅Số câu đúng:</strong> {selectedSession.correctCount}</p>
            <p><strong>❌Số câu sai:</strong> {selectedSession.incorrectCount}</p>
            <p><strong>🎯Tỷ lệ đúng</strong> {selectedSession.percentage}</p>
            <p><strong>🕧Thời gian:</strong> {selectedSession.timestamp}</p>
          </div>
        ) : (
          <p className="not-found">Không tìm thấy dữ liệu phù hợp.</p>
        )}
      </div>
    </>
  );
}

export default ReviewAnswers;
