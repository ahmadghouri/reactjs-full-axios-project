import { useEffect } from 'react';
import { getPost } from './api/PostApi';
import './App.css'
import Post from './components/Post';

function App() {



  return (
    <>
    <section className='main-section'>
     <Post/>
    </section>
    </>
  )
}

export default App
