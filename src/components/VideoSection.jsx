import './VideoSection.css'

function VideoSection() {
  return (
    <section className="video-section">
      <h2 className="section-title">
        <span className="title-light">Визуализация</span>
        <span className="title-dark">Образы поэмы</span>
      </h2>
      
      <div className="video-container">
        <div className="video-wrapper">
          <div className="video-placeholder">
            <div className="video-backdrop"></div>
            <div className="play-button">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <div className="video-overlay">
              <p className="video-title">«Демон» в искусстве</p>
              <p className="video-description">
                Поэма Лермонтова вдохновила множество художников, композиторов и режиссеров. 
                Михаил Врубель создал серию мистических полотен, Антон Рубинштейн написал оперу, 
                а образ Демона стал одним из самых узнаваемых в русской культуре.
              </p>
            </div>
          </div>
        </div>
        
        <div className="video-info">
          <h3 className="info-title">Культурное наследие</h3>
          <div className="info-content">
            <div className="info-item">
              <div className="info-icon">🎨</div>
              <div className="info-text">
                <h4>Михаил Врубель</h4>
                <p>Создал легендарные картины «Демон сидящий» (1890) и «Демон поверженный» (1902), 
                  которые стали визуальным воплощением лермонтовского героя</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">🎵</div>
              <div className="info-text">
                <h4>Антон Рубинштейн</h4>
                <p>Написал оперу «Демон» (1871), которая до сих пор ставится на лучших сценах мира</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">📚</div>
              <div className="info-text">
                <h4>Литературное влияние</h4>
                <p>Образ Демона повлиял на творчество Врубеля, Блока, Маяковского и многих других 
                  деятелей русской культуры</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">🎭</div>
              <div className="info-text">
                <h4>Театральные постановки</h4>
                <p>Поэма многократно адаптировалась для театра, балета и кино, каждый раз 
                  получая новое прочтение</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="artistic-quotes">
        <div className="quote-block">
          <p className="quote-text">
            «Врубелевский Демон — это не просто иллюстрация к Лермонтову. Это новый миф, 
            рожденный из слияния слова и цвета.»
          </p>
          <p className="quote-author">— А. Блок</p>
        </div>
      </div>
    </section>
  )
}

export default VideoSection
