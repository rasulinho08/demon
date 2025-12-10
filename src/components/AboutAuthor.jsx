import './AboutAuthor.css'

function AboutAuthor() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-portrait">
          <div className="portrait-frame">
            <div className="portrait-placeholder" style={{backgroundImage: 'url(/dyavol.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="portrait-overlay">М.Ю.</div>
            </div>
            <div className="portrait-glow"></div>
          </div>
        </div>
        
        <div className="about-content">
          <h2 className="section-title">
            <span className="title-light">Михаил Юрьевич</span>
            <span className="title-dark">Лермонтов</span>
          </h2>
          
          <div className="about-text">
            <p className="text-paragraph">
              Михаил Юрьевич Лермонтов — гений русской литературы, чья жизнь была столь же 
              трагична и противоречива, как судьба его бессмертного героя. Родившийся в 1814 году, 
              он прожил всего 26 лет, но оставил наследие, которое продолжает волновать сердца 
              спустя два столетия.
            </p>
            
            <p className="text-paragraph">
              «Демон» — это не просто поэма. Это труд всей короткой, но яркой жизни поэта. 
              Лермонтов начал работу над произведением в пятнадцать лет, в 1829 году, и продолжал 
              переписывать и совершенствовать его до самой смерти в 1841 году. Поэма прошла через 
              восемь редакций, каждая из которых углубляла философский конфликт между светом и тьмой, 
              добром и злом, любовью и проклятием.
            </p>
            
            <p className="text-paragraph highlight-text">
              Величественная природа Кавказа стала не просто декорацией, но живым персонажем поэмы. 
              Ссылка на Кавказ оказала огромное влияние на творчество Лермонтова — здесь он нашел 
              вдохновение в диких горных вершинах, бездонных ущельях и свободолюбивом духе горцев.
            </p>
            
            <p className="text-paragraph">
              Поэма была слишком дерзкой для своего времени. Царская цензура видела в ней богоборчество 
              и опасную философию. При жизни Лермонтова «Демон» не был опубликован полностью — лишь 
              фрагменты просачивались в литературные круги, распространяясь в рукописных копиях и 
              вызывая восхищение и споры.
            </p>
            
            <p className="text-paragraph">
              Демон Лермонтова — это alter ego самого поэта. Одиночество, презрение к светскому 
              обществу, невозможность найти родственную душу, постоянная внутренняя борьба между 
              высокими идеалами и мрачным отчаянием — всё это черты не только падшего ангела, 
              но и самого Михаила Юрьевича.
            </p>
            
            <p className="text-paragraph">
              Поэт был изгнанником в своем собственном мире: непонятый обществом, презираемый властью, 
              обреченный на раннюю смерть на дуэли. Его Демон — это крик души человека, который видел 
              всю фальшь и мелочность окружающего мира, но не мог найти в нем места для своей 
              страстной и бунтующей натуры.
            </p>
            
            <div className="author-quote-block">
              <div className="quote-mark">"</div>
              <p className="quote-text">
                «Что же мне так больно и так трудно? Я не знаю. Тоска души моей — это не хандра, 
                это страшная пустота, которую ничем не наполнишь...»
              </p>
              <p className="quote-author">— М.Ю. Лермонтов</p>
            </div>
          </div>
          
          <div className="timeline-dates">
            <div className="date-item">
              <span className="date">1829</span>
              <span className="date-label">Первая редакция</span>
            </div>
            <div className="date-separator"></div>
            <div className="date-item">
              <span className="date">1839</span>
              <span className="date-label">Последняя редакция</span>
            </div>
            <div className="date-separator"></div>
            <div className="date-item">
              <span className="date">1841</span>
              <span className="date-label">Гибель поэта</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutAuthor
