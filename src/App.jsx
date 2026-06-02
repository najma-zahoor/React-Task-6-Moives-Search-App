import './App.css'

function App() {
  return (
    <>
      <h1>Movies App</h1>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <input
          type="text"
          className="search-bar"
          placeholder="Search Movies"
        />

        <button className="play-btn">
          Play
        </button>
      </div>

      <h2>Your List</h2>

      <div className="movie-row">
        <div className="card">
          <img
            src="https://akns-images.eonline.com/eol_images/Entire_Site/20191019/rs_634x941-191119145916-634-Little-Women-CE-111919.jpg?fit=around%7C776:1152&output-quality=90&crop=776:1152;center,top"
            alt="Movie Poster"
          />
        </div>

        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdsMELBV2IPHNvtUajKcBPcDS__Nwj3aISwA&s"
            alt="Movie Poster"
          />
        </div>

        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlX9cAiiU8TDCTVaDIaYy5K3wwI2ixSUYLNQ&s"
            alt="Movie Poster"
          />
        </div>

        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReCARr41jAA3oUnCyWrBN97oiNrQHVGUwA5A&s"
            alt="Movie Poster"
          />
        </div>
      </div>

      <h2>Recommended for You</h2>

      <div className="movie-row">
        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5RjcjADw0roev4QcXSlTG7hfCBHbq5-DJT56URqZm9g&s"
            alt="Movie Poster"
          />
        </div>

        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAiQWg0Qxq2GLy1OQSEeTPIEBnULLPOk_E0EFB-PYBJw&s"
            alt="Movie Poster"
          />
        </div>

        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUkMo5TAyQ_X-0hQcQ4yfjSpjtIirbSwMeEQ&s"
            alt="Movie Poster"
          />
        </div>

        <div className="card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIjYbK96NF0Fi9uMBk_qsCoaOX__Qq0MxeIA&s"
            alt="Movie Poster"
          />
        </div>
      </div>
    </>
  )
}

export default App