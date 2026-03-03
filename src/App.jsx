import './App.css'
import Blogs from './components/Blogs/Blogs'
import Navbar from './components/Navbar/Navbar'

function App() {
  
  return (
    <>
      <Navbar />


<div className="main-container flex">
  <div className="left-container w-[70%] text-center">
    
    <Blogs></Blogs>
  </div>

  <div className="right-container w-[30%] text-center border-2">
    <h1>Reading Count: 0</h1>
    <h1>Bookmark Count: 0</h1>
  </div>
</div>

    </>
  )
}

export default App
