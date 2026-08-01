import { ArrowDown, ArrowLeft, ArrowUpLeft } from "lucide-react";
import { AmbientBackground, BackgroundAudio, Footer, HeroMotionBackground, MediaCard, Navbar, SectionHeading, TextLink, VideoCard } from "./components";
import { media } from "./media";

const publicAsset = (file: string) => `${import.meta.env.BASE_URL}media/${file}`;

function App() {
  return (
    <>
      <AmbientBackground />
      <BackgroundAudio src={media.campaignMotion.src} />
      <Navbar />
      <main>
        <section className="hero" id="home">
          <HeroMotionBackground video={media.heroVideo.src} poster={media.heroVideo.poster!} />
          <div className="hero__content shell">
            <div className="hero__copy">
              <p className="eyebrow eyebrow--light" dir="ltr">KAI COFFEE — VISUAL IDENTITY</p>
              <h1>کمتر، بهتر.</h1>
              <p className="hero__english display" dir="ltr">Less, Better.</p>
              <p className="hero__intro">تجربه‌ای آرام، مدرن و ماندگار؛<br />جایی که کیفیت در سادگی دیده می‌شود.</p>
              <div className="hero__actions">
                <a className="button button--light" href="#campaigns">کشف دنیای KAI <ArrowLeft size={18} /></a>
                <TextLink href="#identity">مشاهده هویت بصری</TextLink>
              </div>
            </div>
            <a className="scroll-cue" href="#about"><span>برای کشف بیشتر</span><ArrowDown size={17} /></a>
          </div>
          <div className="hero-panel shell" id="about">
            <div className="hero-panel__copy">
              <p className="micro-label">درباره KAI</p>
              <h2>سادگی، زبان اصلی برند است.</h2>
              <p>در KAI هر خط، هر فاصله و هر رنگ با هدف خلق تجربه‌ای آرام، مدرن و ماندگار انتخاب شده است.</p>
            </div>
            <div className="hero-panel__values">
              {["کیفیت", "اصالت", "تجربه"].map((value, index) => (
                <a href="#identity" key={value}><span>0{index + 1}</span><b>{value}</b><ArrowUpLeft size={17} /></a>
              ))}
            </div>
          </div>
        </section>

        <section className="identity section shell" id="identity">
          <SectionHeading eyebrow="VISUAL IDENTITY" title="هویت بصری KAI" />
          <div className="identity__grid">
            <VideoCard item={media.identityVideo} className="identity__video" label="ساخت نشانه‌ی اصلی KAI" />
            <div className="identity__copy reveal">
              <p>طراحی هویت KAI بر پایه‌ی اصل <span dir="ltr">«Less, Better.»</span> شکل گرفته است؛ جایی که سادگی به زبان اصلی برند تبدیل می‌شود.</p>
              <p>هر خط، هر فاصله و هر رنگ با هدف خلق تجربه‌ای آرام، مدرن و ماندگار انتخاب شده است. فضای خالی نه یک خلأ، بلکه بخشی از طراحی است؛ فرصتی برای نفس کشیدن محتوا و دیده شدن محصول.</p>
              <p>رنگ‌های گرم و طبیعی، شخصیت برند را به کیفیت، اصالت و حس دعوت‌کنندگی پیوند می‌دهند؛ در حالی که تایپوگرافی مینیمال، وضوح و اعتماد را تقویت می‌کند.</p>
              <div className="identity__mark" aria-hidden="true">&amp;</div>
            </div>
            <MediaCard item={media.manifesto} className="identity__manifesto" />
          </div>
          <figure className="sticker-showcase reveal" aria-labelledby="sticker-showcase-caption">
            <div className="sticker-showcase__backdrop" aria-hidden="true">
              <span>KAI</span>
              <b>&amp;</b>
              <span>CAFÉ</span>
            </div>
            <div className="sticker-showcase__poster">
              <img
                src={media.stickers.src}
                alt={media.stickers.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <img className="sticker-showcase__sticker sticker-showcase__sticker--matcha" src={publicAsset("sticker-matcha.png")} alt="" loading="lazy" decoding="async" />
            <img className="sticker-showcase__sticker sticker-showcase__sticker--sandwich" src={publicAsset("sticker-breakfast.png")} alt="" loading="lazy" decoding="async" />
            <img className="sticker-showcase__sticker sticker-showcase__sticker--croissant" src={publicAsset("sticker-croissant.png")} alt="" loading="lazy" decoding="async" />
            <img className="sticker-showcase__sticker sticker-showcase__sticker--purple" src={publicAsset("sticker-purple-drink.png")} alt="" loading="lazy" decoding="async" />
            <figcaption id="sticker-showcase-caption">
              <span dir="ltr">KAI STICKER PACK</span>
              <p>یک مجموعه کوچک از طعم‌ها و حال‌وهوای KAI</p>
            </figcaption>
          </figure>
        </section>

        <section className="campaign section" id="campaigns">
          <div className="shell">
            <div className="campaign__header">
              <SectionHeading eyebrow="CREATIVE POTENTIAL" title="فراتر از یک فنجان" />
              <div className="campaign__copy reveal">
                <p>پتانسیل اجرای ایده‌های خلاقانه برای کافه KAI بسیار گسترده است.</p>
                <p>با توجه به مناسبت‌ها و ترندهای روز، می‌توان کمپین‌ها و محتواهای متنوعی طراحی کرد تا برند همواره به‌روز، پویا و جذاب باقی بماند.</p>
                <p>هدف ما افزایش کیفیت، معرفی محصولات جدید، جذب مشتریان بیشتر و ایجاد رشد پایدار برای برند است.</p>
              </div>
            </div>
            <div className="campaign-collage" aria-label="گالری کمپین‌های KAI">
              <MediaCard item={media.campaignBoard} className="campaign-collage__wide" />
              <MediaCard item={media.skyDrinks} className="campaign-collage__tall" />
              <VideoCard item={media.campaignMotion} className="campaign-collage__motion" label="طعم‌ها در حرکت" />
              <MediaCard item={media.strawberry} className="campaign-collage__small" />
            </div>
          </div>
        </section>

        <section className="products section" id="products">
          <div className="shell">
            <SectionHeading
              eyebrow="PRODUCT EXPERIENCE"
              title="محصول، قهرمان تصویر است."
              intro="فضای بصری KAI با حذف عناصر غیرضروری، تمرکز را بر رنگ، بافت و کیفیت محصول حفظ می‌کند."
            />
            <VideoCard item={media.lineupVideo} className="product-reel" label="خانواده‌ی محصولات KAI" />
            <div className="product-quality">
              <div className="product-quality__copy reveal">
                <p className="micro-label">QUALITY IN DETAIL</p>
                <h3>کیفیت، از نزدیک.</h3>
                <p>نور، رنگ و بافت بدون حواس‌پرتی روایت می‌شوند؛ تا هر محصول با شخصیت واقعی خودش دیده شود.</p>
              </div>
              <MediaCard item={media.sunlightDrinks} />
            </div>
            <div className="cookie-story">
              <div className="cookie-story__label reveal"><span>01 — 03</span><p>یک روایت گرم و هماهنگ از جزئیات محصول</p></div>
              <MediaCard item={media.cookieDark} />
              <MediaCard item={media.cookieChip} />
              <MediaCard item={media.cookieLight} />
            </div>
          </div>
        </section>

        <section className="extensions section" id="extensions">
          <div className="shell">
            <SectionHeading
              eyebrow="BRAND EXTENSIONS"
              title="KAI، فراتر از کافه"
              intro="یک هویت منسجم می‌تواند از بسته‌بندی و منو تا محصولات جانبی، تجربه‌های دیجیتال و کمپین‌های مناسبتی ادامه پیدا کند."
            />
            <div className="extensions__grid">
              <VideoCard item={media.revealVideo} className="extensions__landscape" label="رونمایی محصول" />
              <VideoCard item={media.caseCloseVideo} className="extensions__vertical" label="جزئیات در حرکت" />
              <MediaCard item={media.merchSquare} className="extensions__square" />
              <MediaCard item={media.merchPack} className="extensions__pack" />
              <VideoCard item={media.inHandVideo} className="extensions__hand" label="هویت در استفاده" />
            </div>
          </div>
        </section>

        <section className="principles section shell" aria-labelledby="principles-title">
          <div className="principles__head reveal">
            <p className="eyebrow" dir="ltr">CAMPAIGN PRINCIPLES</p>
            <h2 id="principles-title">یک سیستم،<br />چندین امکان.</h2>
          </div>
          <div className="principles__items">
            {[
              ["01", "به‌روز و منعطف", "طراحی محتوا متناسب با مناسبت‌ها، فصل‌ها و ترندهای روز."],
              ["02", "محصول‌محور", "تمرکز بر کیفیت، رنگ، بافت و تجربه‌ی واقعی محصولات KAI."],
              ["03", "رشد پایدار", "ساخت یک سیستم بصری منسجم برای جذب مخاطب و تقویت ماندگاری برند."],
            ].map(([num, title, copy]) => (
              <article key={num} className="reveal"><span>{num}</span><h3>{title}</h3><p>{copy}</p><ArrowUpLeft size={18} /></article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta__mark" aria-hidden="true">&amp;</div>
          <div className="final-cta__content shell reveal">
            <p className="eyebrow" dir="ltr">THE KAI WAY</p>
            <h2>هر ایده، فرصتی برای ساختن<br />یک تجربه‌ی تازه است.</h2>
            <p>KAI می‌تواند با حفظ سادگی و اصالت خود، همواره تازه، خلاق و به‌یادماندنی باقی بماند.</p>
            <a className="button button--dark" href="#campaigns">مشاهده کمپین‌های KAI <ArrowLeft size={18} /></a>
            <span className="display" dir="ltr">Less, Better.</span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
