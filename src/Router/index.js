import LayoutDefault from "../Layout/LayoutDefault";
import Home from '../Page/Home';
import Login from '../Page/Login';
import Register from '../Page/Register';
import Logout from '../Page/Logout';
import PrivateRouter from "../Components/PrivateRouter";
import Decks from '../Page/Decks';
import Flashcards from '../Page/Flashcards';
import ReviewAnswers from '../Page/ReviewAnswers';
import ReviewSessions from '../Page/ReviewSessions';
import LoginSuccess from "../Page/LoginSuccess";

export const router = [
  {
    path: "/",
    element: <LayoutDefault />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/logout",
        element: <Logout />,
      },
      {
        element: <PrivateRouter />,
        children: [
          {
            path: '/decks',
            element: <Decks />
          },
          {
            path: '/loginsuccess',
            element: <LoginSuccess />
          },
          {
            path: '/flashcards/:id',
            element: <Flashcards />
          },
          {
            path: '/reviewanswers/:id',
            element: <ReviewAnswers />
          },
          {
            path: '/reviewsessions',
            element: <ReviewSessions />
          }
        ]
      }
    ]
  }
];