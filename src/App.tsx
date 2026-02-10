import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { HomePage } from './pages/HomePage'
import { TopicPage } from './pages/TopicPage'
import { SocialSharePage } from './pages/SocialSharePage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'tema/:topicId',
        element: <TopicPage />,
      },
      {
        path: 'compartir',
        element: <SocialSharePage />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
