import './Gallery.css'

function Gallery() {
  const images = [
    {
      id: 1,
      title: "Демон над вершинами",
      description: "Величественная фигура Демона парит над заснеженными пиками Кавказа на закате",
      type: "demon",
      image: "/dyavol.jpg"
    },
    {
      id: 2,
      title: "Тамара танцует",
      description: "Прекрасная княжна в традиционном грузинском платье танцует перед свадьбой",
      type: "tamara"
    },
    {
      id: 3,
      title: "Монастырь в горах",
      description: "Древний монастырь, скрытый в горном ущелье, окутанный туманом",
      type: "monastery"
    },
    {
      id: 4,
      title: "Поцелуй смерти",
      description: "Трагический момент: Демон склоняется к Тамаре в её келье",
      type: "kiss"
    },
    {
      id: 5,
      title: "Ангел и душа",
      description: "Ангел уносит душу Тамары в небеса, Демон смотрит снизу",
      type: "angel"
    },
    {
      id: 6,
      title: "Врубель: Демон сидящий",
      description: "Знаменитая картина М.А. Врубеля (1890) — визуальный образ поэмы",
      type: "vrubel"
    }
  ]

  return (
    <section className="gallery-section">
      <h2 className="section-title">
        <span className="title-light">Галерея</span>
        <span className="title-dark">Образы и искусство</span>
      </h2>
      
      <p className="gallery-intro">
        Поэма «Демон» вдохновила множество художников. Наиболее известны работы Михаила Врубеля, 
        который создал целую серию полотен, посвященных лермонтовскому герою. Эти образы стали 
        неотъемлемой частью русской культуры.
      </p>
      
      <div className="gallery-grid">
        {images.map((image) => (
          <div key={image.id} className={`gallery-item gallery-${image.type}`}>
            <div className="gallery-image">
              <div className="image-placeholder" style={image.image ? {backgroundImage: `url(${image.image})`, backgroundSize: 'cover', backgroundPosition: 'center'} : {}}>
                {!image.image && (
                  <div className="placeholder-icon">
                    {image.type === 'demon' && '👁️'}
                    {image.type === 'tamara' && '💃'}
                    {image.type === 'monastery' && '⛪'}
                    {image.type === 'kiss' && '💋'}
                    {image.type === 'angel' && '👼'}
                    {image.type === 'vrubel' && '🎨'}
                  </div>
                )}
              </div>
              <div className="image-overlay">
                <h3 className="image-title">{image.title}</h3>
                <p className="image-description">{image.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="vrubel-section">
        <h3 className="vrubel-title">Михаил Врубель и «Демон»</h3>
        <div className="vrubel-content">
          <p className="vrubel-text">
            Михаил Александрович Врубель (1856–1910) был одержим образом Демона. Он создал 
            несколько версий картины, каждая из которых отражала разные грани лермонтовского героя:
          </p>
          
          <div className="vrubel-works">
            <div className="work-item">
              <h4>«Демон сидящий» (1890)</h4>
              <p>
                Самая известная работа. Демон изображен в момент задумчивости и скорби, 
                его фигура мощная, но не агрессивная. Он сидит, обняв колени, и смотрит 
                вдаль с невыразимой тоской. Это образ не злодея, а трагического героя, 
                страдающего от своего одиночества.
              </p>
            </div>
            
            <div className="work-item">
              <h4>«Демон летящий» (1899)</h4>
              <p>
                Демон изображен в полете над горами. Его фигура динамична, крылья распахнуты, 
                взгляд устремлен вперед. Это момент поиска, стремления, надежды. Врубель 
                показывает Демона не как падшего, а как ищущего — ищущего любовь, искупление, 
                смысл существования.
              </p>
            </div>
            
            <div className="work-item">
              <h4>«Демон поверженный» (1902)</h4>
              <p>
                Самая трагическая из серии. Демон изображен после окончательного поражения, 
                его тело разбито, крылья сломаны, взгляд потух. Это образ абсолютного краха, 
                конца всех надежд. Врубель писал эту картину в состоянии душевного кризиса, 
                и она стала пророческой — вскоре художник был помещен в психиатрическую клинику.
              </p>
            </div>
          </div>
          
          <p className="vrubel-text">
            Врубель не просто иллюстрировал Лермонтова — он создал собственный миф о Демоне, 
            слив воедино слово и цвет, поэзию и живопись. Его Демон — это символ русского 
            модерна, образ вечной борьбы человека с самим собой.
          </p>
        </div>
      </div>
      
      <div className="cultural-impact">
        <h3 className="impact-title">Культурное влияние</h3>
        <div className="impact-grid">
          <div className="impact-item">
            <div className="impact-icon">📖</div>
            <h4>Литература</h4>
            <p>Образ Демона повлиял на Врубеля, Блока, Маяковского и многих других русских писателей</p>
          </div>
          
          <div className="impact-item">
            <div className="impact-icon">🎭</div>
            <h4>Театр</h4>
            <p>Множество театральных постановок и балетов, включая знаменитую хореографию Фокина</p>
          </div>
          
          <div className="impact-item">
            <div className="impact-icon">🎬</div>
            <h4>Кино</h4>
            <p>Экранизации и вольные интерпретации поэмы в российском и советском кино</p>
          </div>
          
          <div className="impact-item">
            <div className="impact-icon">🎵</div>
            <h4>Музыка</h4>
            <p>Опера Рубинштейна, романсы, симфонические поэмы, рок-оперы</p>
          </div>
        </div>
      </div>
      
      <div className="gallery-footer">
        <p className="footer-quote">
          «Демон» Лермонтова и Врубеля — это не просто литературное произведение и живописная серия. 
          Это культурный код русской души, вечный символ разрыва между идеалом и реальностью, 
          между стремлением к свету и притяжением тьмы.
        </p>
      </div>
    </section>
  )
}

export default Gallery
