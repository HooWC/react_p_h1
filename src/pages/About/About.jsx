import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1 className="about-title">关于我们</h1>
          <p className="about-subtitle">
            致力于为您提供最优质的购物体验
          </p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <div className="section-text">
              <h2>我们的故事</h2>
              <p>
                ModernShop 成立于2024年，是一家专注于现代化购物体验的电商平台。
                我们相信科技能够让购物变得更加便捷、愉悦和安全。
              </p>
              <p>
                从创立之初，我们就致力于为客户提供精选的高品质产品，
                结合最先进的技术和最贴心的服务，打造全新的购物体验。
              </p>
            </div>
            <div className="section-image">
              <img src="https://picsum.photos/500/400?random=about1" alt="我们的故事" />
            </div>
          </section>

          <section className="about-section reverse">
            <div className="section-text">
              <h2>我们的使命</h2>
              <p>
                让每一位客户都能享受到便捷、安全、愉悦的购物体验，
                通过精选的产品和优质的服务，为用户创造真正的价值。
              </p>
              <ul className="mission-list">
                <li>提供高品质的产品选择</li>
                <li>确保安全可靠的交易环境</li>
                <li>提供快速便捷的配送服务</li>
                <li>建立信任透明的客户关系</li>
              </ul>
            </div>
            <div className="section-image">
              <img src="https://picsum.photos/500/400?random=about2" alt="我们的使命" />
            </div>
          </section>
        </div>

        <section className="values-section">
          <h2 className="section-title">我们的价值观</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>用户至上</h3>
              <p>始终以客户需求为中心，持续改善用户体验</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔒</div>
              <h3>诚信可靠</h3>
              <p>建立透明、安全、可信赖的购物环境</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h3>追求卓越</h3>
              <p>不断创新，追求更高的产品和服务质量</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>合作共赢</h3>
              <p>与合作伙伴携手，共同创造更大价值</p>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <h2 className="section-title">我们的成就</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">满意客户</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">产品销售</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">服务可用性</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">客户支持</div>
            </div>
          </div>
        </section>

        <section className="team-section">
          <h2 className="section-title">我们的团队</h2>
          <div className="team-grid">
            <div className="team-member">
              <img src="https://picsum.photos/200/200?random=team1" alt="团队成员" />
              <h3>张明</h3>
              <p>创始人 & CEO</p>
            </div>
            <div className="team-member">
              <img src="https://picsum.photos/200/200?random=team2" alt="团队成员" />
              <h3>李娜</h3>
              <p>技术总监</p>
            </div>
            <div className="team-member">
              <img src="https://picsum.photos/200/200?random=team3" alt="团队成员" />
              <h3>王强</h3>
              <p>产品经理</p>
            </div>
            <div className="team-member">
              <img src="https://picsum.photos/200/200?random=team4" alt="团队成员" />
              <h3>刘芳</h3>
              <p>客服总监</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
