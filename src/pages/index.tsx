import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type CardItem = {
  title: string;
  icon: string;
  description: string;
  link: string;
  color: string;
};

const WorkCards: CardItem[] = [
  {
    title: '测试相关',
    icon: '🔍',
    description: '测试用例编写、自动化测试、Bug 管理等测试工作经验',
    link: '/docs/work/testing/intro',
    color: 'var(--card-color-blue)',
  },
  {
    title: '工具使用',
    icon: '🛠️',
    description: 'Jira、飞书、Git、Cursor 等工具的使用技巧',
    link: '/docs/work/tools/intro',
    color: 'var(--card-color-green)',
  },
];

const PersonalCards: CardItem[] = [
  {
    title: '学习笔记',
    icon: '📝',
    description: '编程语言、测试技术、AI 工具等学习记录',
    link: '/docs/personal/learning/intro',
    color: 'var(--card-color-purple)',
  },
  {
    title: '读书笔记',
    icon: '📚',
    description: '技术书籍和方法论书目的阅读笔记与摘要',
    link: '/docs/personal/reading/intro',
    color: 'var(--card-color-orange)',
  },
];

function NavCard({title, icon, description, link, color}: CardItem) {
  return (
    <Link to={link} className={styles.navCard} style={{'--card-accent': color} as React.CSSProperties}>
      <div className={styles.cardIcon}>{icon}</div>
      <div className={styles.cardContent}>
        <Heading as="h3" className={styles.cardTitle}>{title}</Heading>
        <p className={styles.cardDesc}>{description}</p>
      </div>
      <span className={styles.cardArrow}>→</span>
    </Link>
  );
}

function HeroSection() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroInner}>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <div className={styles.heroStats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>2</span>
              <span className={styles.statLabel}>知识分区</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>4</span>
              <span className={styles.statLabel}>文档分类</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>∞</span>
              <span className={styles.statLabel}>持续积累</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function CardSection({title, subtitle, cards}: {title: string; subtitle: string; cards: CardItem[]}) {
  return (
    <section className={styles.cardSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>{title}</Heading>
          <p className={styles.sectionSubtitle}>{subtitle}</p>
        </div>
        <div className={styles.cardGrid}>
          {cards.map((card, idx) => (
            <NavCard key={idx} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickStart() {
  return (
    <section className={styles.quickStart}>
      <div className="container">
        <div className={styles.quickStartInner}>
          <Heading as="h2" className={styles.quickStartTitle}>快速开始</Heading>
          <p className={styles.quickStartDesc}>
            选择一个分区开始浏览，或查看最新动态了解知识库更新。
          </p>
          <div className={styles.quickStartButtons}>
            <Link className="button button--primary button--lg" to="/docs/work/testing/intro">
              浏览工作笔记
            </Link>
            <Link className="button button--outline button--lg" to="/blog">
              查看最新动态
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="首页" description="个人知识库 - 工作笔记与个人知识的集中管理">
      <HeroSection />
      <main>
        <CardSection
          title="工作笔记"
          subtitle="测试经验、工具使用、项目文档"
          cards={WorkCards}
        />
        <CardSection
          title="个人知识"
          subtitle="学习笔记、读书摘要、技能积累"
          cards={PersonalCards}
        />
        <QuickStart />
      </main>
    </Layout>
  );
}
