import React, { useEffect } from 'react';
import './index.css';

const App = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="app">
      <Nav />
      <Hero />
      <Philosophy />
      <Pricing />
      <KidsTraining />
      <Relaxation />
      <Staff />
      <Footer />
    </div>
  );
};

const Nav = () => (
  <nav style={{
    position: 'fixed', top: 0, width: '100%', zIndex: 100,
    background: 'rgba(0,0,0,0.9)', borderBottom: '1px solid rgba(255,255,255,0.1)'
  }}>
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '2px', color: 'white' }}>
        THE ONE MINUTE
      </div>
      <ul style={{ display: 'flex', gap: '2rem' }} className="nav-links">
        {['理念', '料金', 'キッズ', 'リラクゼーション', 'スタッフ'].map((item, index) => {
          const key = ['philosophy', 'pricing', 'kids', 'relaxation', 'staff'][index];
          return (
            <li key={key} className="nav-item">
              <a href={`#${key}`} style={{ fontSize: '0.9rem', fontWeight: '600', color: 'white' }}>
                {item}
              </a>
            </li>
          );
        })}
        <li>
          <a href="#contact" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>お問い合わせ</a>
        </li>
      </ul>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero" id="home">
    <img src="/assets/hero.png" alt="Gym" className="hero-bg" />
    <div className="hero-overlay"></div>
    <div className="container hero-content" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
      <h1 style={{ fontSize: '4rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '1.5rem', color: 'white' }}>
        理想の自分を、<br />
        最短で掴め。
      </h1>
      <p style={{ fontSize: '1.25rem', color: '#ddd', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
        埼玉県北本市 総合フィットネススタジオ<br />
        心と身体を変える、1分間の真剣勝負。
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <a href="#pricing" className="btn-primary">料金を見る</a>
        <a href="#contact" className="btn-primary" style={{ background: 'transparent', color: 'white' }}>
          体験予約
        </a>
      </div>
    </div>
  </section>
);

const Philosophy = () => (
  <section id="philosophy" className="section-padding">
    <div className="container">
      <h2 className="section-title">理念</h2>
      <div className="grid-2" style={{ alignItems: 'center' }}>
        <div style={{ paddingRight: '2rem' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'white' }}>
            心身ともに徹底サポート
          </h3>
          <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: '#ddd' }}>
            2020年から現在まで、数多くのお客様を筋トレ初心者の状態から、心身ともに徹底的にサポート。
          </p>
          <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: '#ddd' }}>
            ボディメイクコンテスト出場を決意に導き、優勝・入賞選手を多数輩出しています。
            あなたの「変わりたい」という想いに、全力で応えます。
          </p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', fontWeight: '800', color: 'white', marginBottom: '1rem' }}>No.1</div>
          <p style={{ fontSize: '1.2rem', color: 'white' }}>実績と信頼の指導力</p>
          <div style={{ marginTop: '2rem', height: '1px', background: 'white' }}></div>
          <ul style={{ marginTop: '2rem', fontSize: '1rem', textAlign: 'left', listStyle: 'none', color: '#ddd' }}>
            <li style={{ marginBottom: '0.5rem' }}>✓ 初心者からプロまで対応</li>
            <li style={{ marginBottom: '0.5rem' }}>✓ コンテスト優勝・入賞者多数</li>
            <li style={{ marginBottom: '0.5rem' }}>✓ メンタル面も完全バックアップ</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="section-padding" style={{ background: '#080808' }}>
    <div className="container">
      <h2 className="section-title">料金プラン</h2>

      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="glass-card" style={{ display: 'inline-block', minWidth: '300px' }}>
          <h3>入会金</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', color: 'white' }}>10,000円</p>
          <p style={{ fontSize: '0.9rem', opacity: 0.8, color: '#ddd' }}>会員証発行・事務手数料</p>
          <p style={{ fontSize: '0.8rem', opacity: 0.6, color: '#aaa' }}>※レンタル利用の方は対象外</p>
          <div style={{ marginTop: '1rem', padding: '10px', border: '1px solid #333', borderRadius: '4px' }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>お支払い方法</p>
            <p style={{ fontSize: '0.8rem', marginTop: '5px', color: '#ddd' }}>●現金</p>
            <p style={{ fontSize: '0.8rem', color: '#ddd' }}>●クレジットカード (VISA/Mastercard/JCB/Diners/Amex)</p>
            <p style={{ fontSize: '0.8rem', color: '#ddd' }}>●電子決済 (PayPay/d払い/auPAY/楽天Pay)</p>
            <p style={{ fontSize: '0.7rem', color: '#ddd', marginTop: '5px' }}>※キャッシュレス決済は手数料3%かかります</p>
          </div>
        </div>
      </div>

      <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'white' }}>レッスンチケット</h3>
      <p style={{ textAlign: 'center', marginBottom: '2rem', opacity: 0.8, maxWidth: '600px', margin: '0 auto 2rem', color: '#ddd' }}>
        スタジオレッスンを受講する為に必要になります。15分の回数券でレッスンの時間や内容を様々なバリエーションで受けられます。
      </p>
      <div className="grid-3" style={{ marginBottom: '4rem' }}>
        <PricingCard title="50回券" price="20,000円" unitPrice="400円 / 15分あたり"
          features={["有効期限 7ヶ月", "30分レッスン × 25回分", "60分 × 12回 ＋ 30分 × 1回"]} highlight />
        <PricingCard title="20回券" price="10,000円" unitPrice="500円 / 15分あたり"
          features={["有効期限 5ヶ月", "30分レッスン × 10回分", "60分 × 5回分"]} />
        <PricingCard title="10回券" price="6,000円" unitPrice="600円 / 15分あたり"
          features={["有効期限 4ヶ月", "30分レッスン × 5回分", "60分 × 2回 ＋ 30分 × 1回"]} />
      </div>

      <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'white' }}>パーソナルトレーニング</h3>
      <p style={{ textAlign: 'center', marginBottom: '2rem', opacity: 0.8, color: '#ddd' }}>
        ご希望に沿った回数チケットをご購入して頂きます。<br />
        ※チケットの有効期限なし ※トレーニングはチケット１回分でご家族であれば１名から最大７名まで同時に受けられます♪
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '4rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px', textAlign: 'center' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #333' }}>
              <th style={{ padding: '1rem', color: 'white' }}>時間</th>
              <th style={{ padding: '1rem', color: 'white' }}>3回券</th>
              <th style={{ padding: '1rem', color: 'white' }}>5回券</th>
              <th style={{ padding: '1rem', color: 'white' }}>10回券</th>
            </tr>
          </thead>
          <tbody>
            <TableRow label="40分" col1="21,000円" col1sub="＠7,000円" col2="30,000円" col2sub="＠6,000円" col3="50,000円" col3sub="＠5,000円" />
            <TableRow label="50分" col1="24,000円" col1sub="＠8,000円" col2="35,000円" col2sub="＠7,000円" col3="60,000円" col3sub="＠6,000円" />
            <TableRow label="60分" col1="27,000円" col1sub="＠9,000円" col2="40,000円" col2sub="＠8,000円" col3="70,000円" col3sub="＠7,000円" />
          </tbody>
        </table>
        <p style={{ textAlign: 'center', marginTop: '1rem', opacity: 0.6, fontSize: '0.8rem', color: '#aaa' }}>
          ※クレジットカード or キャッシュレス決済の場合、手数料3%が加算されます。（例：60分10回券 72,100円）
        </p>
      </div>

      <div className="grid-2">
        <div className="glass-card">
          <h3>体験料金</h3>
          <ul className="price-list" style={{ marginTop: '1rem' }}>
            <li><span>パーソナルトレーニング (60分)</span> <span>3,000円</span></li>
            <li style={{ fontSize: '0.8rem', color: '#aaa', borderBottom: 'none', paddingTop: 0, marginTop: '-10px' }}>※カウンセリング込み</li>
            <li><span>スタジオレッスン (60分)</span> <span>1,000円</span></li>
            <li><span>スタジオレッスン (30分)</span> <span>500円</span></li>
            <li><span>スタジオレッスン (15分)</span> <span>300円</span></li>
          </ul>
        </div>

        <div className="glass-card">
          <h3>その他サービス</h3>
          <ul className="price-list" style={{ marginTop: '1rem' }}>
            <li><span>ビジター利用 (60分)</span> <span>10,000円</span></li>
            <li style={{ fontSize: '0.8rem', color: '#aaa', borderBottom: 'none', paddingTop: 0, marginTop: '-10px' }}>※入会金なし・家族7名まで同時可</li>
            <li><span>スタジオレンタル (1時間)</span> <span>3,000円</span></li>
            <li><span>スタジオレンタル (2時間)</span> <span>5,000円</span></li>
            <li><span>スタジオレンタル (3時間)</span> <span>7,000円</span></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const PricingCard = ({ title, price, unitPrice, features, highlight }) => (
  <div className="price-card" style={highlight ? { borderColor: 'white', transform: 'scale(1.02)' } : {}}>
    <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>{title}</h4>
    <div style={{ fontSize: '2rem', fontWeight: '700', color: 'white', marginBottom: '0.2rem' }}>{price}</div>
    <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '1.5rem' }}>{unitPrice}</div>
    <ul style={{ fontSize: '0.9rem', color: '#ddd' }}>
      {features.map((f, i) => (
        <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
          <span style={{ color: 'white', marginRight: '10px' }}>✓</span> {f}
        </li>
      ))}
    </ul>
  </div>
);

const TableRow = ({ label, col1, col1sub, col2, col2sub, col3, col3sub }) => (
  <tr style={{ borderBottom: '1px solid #333' }}>
    <td style={{ padding: '1rem', fontWeight: '600', color: 'white' }}>{label}</td>
    <td style={{ padding: '1rem' }}>
      <div style={{ color: 'white' }}>{col1}</div>
      <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{col1sub}</div>
    </td>
    <td style={{ padding: '1rem' }}>
      <div style={{ color: 'white' }}>{col2}</div>
      <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{col2sub}</div>
    </td>
    <td style={{ padding: '1rem' }}>
      <div style={{ color: 'white' }}>{col3}</div>
      <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{col3sub}</div>
    </td>
  </tr>
);

const KidsTraining = () => (
  <section id="kids" className="kids-section section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
    <div className="container grid-2" style={{ alignItems: 'center' }}>
      <div>
        <img src="/assets/kids.png" alt="Kids Training" style={{ width: '100%', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)', filter: 'grayscale(50%)' }} />
      </div>
      <div>
        <h2 className="section-title" style={{ textAlign: 'left', marginLeft: 0, left: 0, transform: 'none' }}>キッズトレーニング</h2>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'white' }}>
          こどもの心身を強くする
        </h3>
        <ul style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '2', color: '#ddd' }}>
          <li>● 運動能力を高めたい！</li>
          <li>● 運動が苦手だけど、好きになりたい！</li>
          <li>● 速く走れるようになりたい！</li>
          <li>● 野球やサッカーが上手くなりたい！</li>
          <li>● かっこいい・きれいな身体になりたい！</li>
          <li>● 新しい友達をつくりたい♪</li>
        </ul>
        <p style={{ color: '#ddd' }}>
          等、お子様の夢を応援し、全力でサポートいたします！
        </p>
      </div>
    </div>
  </section>
);

const Relaxation = () => (
  <section id="relaxation" className="relax-section section-padding">
    <div className="container grid-2" style={{ alignItems: 'center', direction: 'rtl' }}>
      <div style={{ direction: 'ltr' }}>
        <img src="/assets/relax.png" alt="Relaxation" style={{ width: '100%', borderRadius: '4px', filter: 'grayscale(50%)' }} />
      </div>
      <div style={{ direction: 'ltr' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginLeft: 0, left: 0, transform: 'none' }}>リラクゼーション</h2>
        <p style={{ color: 'white', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '1rem' }}>※女性限定</p>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ borderLeft: '4px solid white', paddingLeft: '1rem', color: 'white' }}>肩甲骨はがし</h3>
          <ul className="price-list" style={{ marginTop: '1rem' }}>
            <li><span>10分 (1回)</span> <span>1,000円</span></li>
            <li><span>10分 (10回券)</span> <span>8,000円</span></li>
            <li><span>20分 (1回)</span> <span>1,800円</span></li>
            <li><span>20分 (10回券)</span> <span>15,000円</span></li>
          </ul>
        </div>

        <div>
          <h3 style={{ borderLeft: '4px solid white', paddingLeft: '1rem', color: 'white' }}>アロマハンドマッサージ</h3>
          <ul className="price-list" style={{ marginTop: '1rem' }}>
            <li><span>20分 (1回)</span> <span>2,000円</span></li>
            <li><span>20分 (5回券)</span> <span>8,000円</span></li>
          </ul>
        </div>

        <p style={{ marginTop: '2rem', fontSize: '0.9rem', opacity: 0.7, color: '#aaa' }}>※入会金不要・有効期限なし</p>
      </div>
    </div>
  </section>
);

const Staff = () => (
  <section id="staff" className="section-padding" style={{ background: '#080808' }}>
    <div className="container">
      <h2 className="section-title">スタッフ紹介</h2>

      <div className="grid-2">
        <div className="glass-card staff-card">
          <img src="/assets/staff_takeshi.png" alt="レインボーたけし" className="staff-img" />
          <h3>レインボーたけし</h3>
          <p style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem' }}>代表</p>
          <div style={{ textAlign: 'left', fontSize: '0.9rem', lineHeight: '1.8', color: '#ddd' }}>
            <p>合同会社レインボー・アトラクションズ代表</p>
            <p>東京都渋谷区パーソナルジム the Testosterone 経営</p>
            <p>埼玉県北本市 総合フィットネススタジオ the Oneminute 経営</p>
            <p style={{ margin: '10px 0' }}>東京リゾート＆スポーツ専門学校 スポーツトレーナー科 パーソナルトレーナーコース卒業</p>
            <p>某大手フィットネスクラブ パーソナル部門で1位を獲得。某エグゼクティブ向けコンディショニングパーソナルジム 月間MVP歴代最短で受賞。</p>

            <p style={{ marginTop: '1rem', color: 'white' }}><strong>【主な実績】</strong></p>
            <ul style={{ listStyle: 'none', paddingLeft: '0', color: '#aaa', fontSize: '0.85rem' }}>
              <li>・2021～2022 サマースタイルアワード スポーツモデル部門 優勝</li>
              <li>・2021 NABBA JAPAN スポーツモデル部門 プロカード取得</li>
              <li>・2023 サマースタイルアワード プロ戦 決勝進出 入賞</li>
              <li>・TV出演『ザ！世界仰天ニュース』『村上マヨネーズ』等</li>
            </ul>
          </div>
        </div>

        <div className="glass-card staff-card">
          <img src="/assets/staff_emi.png" alt="檜山 絵美" className="staff-img" />
          <h3>檜山 絵美</h3>
          <p style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem' }}>総合運営マネージャー</p>
          <div style={{ textAlign: 'left', fontSize: '0.9rem', lineHeight: '1.8', color: '#ddd' }}>
            <p>the Oneminute 総合運営マネージャー</p>
            <p>東京都荒川区 梶原バレエワークス 講師</p>
            <p>6歳よりクラシックバレエを始める。Eugene Ballet Company Summer seminar修了。</p>
            <p>2013～ ホットヨガスタジオLAVA公認インストラクター。2016～ 大手スポーツクラブインストラクター。</p>
            <p style={{ marginTop: '1rem', color: 'white' }}><strong>【主な実績】</strong></p>
            <ul style={{ listStyle: 'none', paddingLeft: '0', color: '#aaa', fontSize: '0.85rem' }}>
              <li>・2021 MARTY PRE BALLET COMPETITION Vol.1/3 シニアⅡ 第一位</li>
              <li>・2016～2019 しまじろう全国ツアーコンサート ダンサー</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{ background: '#000', padding: '4rem 0', borderTop: '1px solid #333' }} id="contact">
    <div className="container" style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'white' }}>JOIN THE ONE MINUTE</h2>
      <p style={{ marginBottom: '2rem', color: '#aaa' }}>
        体験のご予約・お問い合わせはメールまたは公式LINEにて
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn-primary" style={{ background: 'white', color: 'black' }}>公式LINE</button>
        <button className="btn-primary" style={{ background: 'transparent', color: 'white', border: '1px solid white' }}>メールで問い合わせ</button>
      </div>
      <div style={{ marginTop: '4rem', color: '#444', fontSize: '0.8rem' }}>
        &copy; {new Date().getFullYear()} The One Minute. All rights reserved.
      </div>
    </div>
  </footer>
);

export default App;
