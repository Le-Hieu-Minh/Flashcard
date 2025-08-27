import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDeckss, getListFlashCard } from "../../Service/FlashCardService";
import Cookies from 'js-cookie';
import './flashcard.scss'
import { postReviewSession } from "../../Service/ReviewSessionService";

function Flashcards() {
  const Params = useParams();
  const navigate = useNavigate();

  const [dataDecks, setDataDecks] = useState([]);
  const [dataFlashCard, setDataFlashCard] = useState([]);
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [inCorrect, setInCorrect] = useState(0);
  const [isFinish, setisFinish] = useState(false);


  useEffect(() => {
    const fetchApi = async () => {
      const result = await getDeckss(Params.id);
      setDataDecks(result);
    }
    fetchApi();
  }, [Params.id]);

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getListFlashCard();
      const filterFlashCard = result.filter(item => item.deckId === parseInt(Params.id));
      setDataFlashCard(filterFlashCard);
    }
    fetchApi();
  }, [Params.id]);


  const currentFlash = dataFlashCard[index];

  const handelClick = () => {
    setShowAnswer(true);
  }
  const handleKnow = (isCorrect) => {

    if (isCorrect === true) {
      setCorrect(prev => prev + 1);
    } else {
      setInCorrect(prev => prev + 1);
    }

    setShowAnswer(false);

    if (index + 1 < dataFlashCard.length) {
      setIndex(prev => prev + 1);
    } else {
      setisFinish(true);
    }

  }

  const handelClickResult = async () => {
    const option = {
      userId: parseInt(Cookies.get('id')),
      deckId: parseInt(Params.id),
      correctCount: correct,
      incorrectCount: inCorrect,
      percentage: parseInt(((correct / dataFlashCard.length) * 100).toFixed(1)),
      timestamp: new Date().toISOString()
    }
    console.log(option);
    const postSession = await postReviewSession(option);
    if (postSession) {
      navigate('/reviewsessions');
    }

  }


  return (
    <>
      <div className="flashcards">
        <div className="flashcards_container">
          <h2>Chủ đề:{dataDecks.name}</h2>
          {isFinish ? (
            <>
              <div className="Congratulations">
                <h2>🎉 Chúc mừng bạn đã hoàn thành</h2>
                <button onClick={handelClickResult}>📊 Xem chi tiết kết quả</button>
              </div>

            </>) : (
            <>
              {currentFlash &&
                (<>
                  <div className="frontback">
                    {!showAnswer ? (
                      <p><strong>Câu hỏi:</strong>{currentFlash.front}</p>
                    ) : (
                      <p><strong>Đáp án:</strong>{currentFlash.back}</p>)
                    }
                  </div>
                  <div className="button" >
                    {!showAnswer ? (
                      <button onClick={handelClick}>Hiện thị đáp án</button>
                    ) : (
                      <>
                        <button onClick={() => { handleKnow(true) }}>Tôi biết ✅</button>
                        <button onClick={() => { handleKnow(false) }}>Tôi không biết ❌</button>
                      </>
                    )
                    }
                  </div>
                  <div className="progress">{index}/{dataFlashCard.length}</div>
                </>
                )
              }
            </>
          )}
        </div>
      </div>
    </>
  )

}

export default Flashcards;
