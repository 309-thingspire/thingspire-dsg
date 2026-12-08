import Link from 'next/link'
import CopyButton from './_components/copy-button'
import { getAllEntries } from '@/lib/components'

// Counted from the catalog so the page can't drift again. The catalog also
// lists the icon library page, which is not a component.
const COMPONENT_COUNT = getAllEntries().filter((entry) => entry.slug !== 'icons').length
const ICON_COUNT = '2,278'

const INSTALL_COMMANDS = [
  { label: 'npm', cmd: 'npm install @309-thingspire/dsg' },
  { label: 'CLI', cmd: 'npx @309-thingspire/ui@latest add button' },
]

const CODE_STYLE = { fontSize: 12, color: 'hsl(var(--muted-foreground))' }

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <span className="hero__badge">v0.1 — Now in public preview</span>
          <h1>Thingspire UI design library, from npm or copy & paste.</h1>
          <p>
            carbonscope-Library의 React 컴포넌트 {COMPONENT_COUNT}개, 아이콘 {ICON_COUNT}개,
            라이트·다크 테마 토큰을 그대로 옮겼습니다. npm 패키지로 설치해 새 버전을 받거나, CLI로
            소스를 복사해 직접 고쳐 쓰세요.
          </p>
          <div className="hero__actions">
            <Link href="/components" className="btn btn--primary">
              Browse components
            </Link>
            <a
              href="https://github.com/309-thingspire/thingspire-dsg"
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline"
            >
              GitHub
            </a>
          </div>

          <div className="hero__cli-list">
            {INSTALL_COMMANDS.map(({ label, cmd }) => (
              <div key={label} className="hero__cli">
                <span className="hero__cli-label">{label}</span>
                <code>$ {cmd}</code>
                <CopyButton text={cmd} className="btn btn--ghost btn--sm" />
              </div>
            ))}
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <div className="hero__stat-value">{COMPONENT_COUNT}</div>
              <div className="hero__stat-label">components</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">{ICON_COUNT}</div>
              <div className="hero__stat-label">icons</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">Light · Dark</div>
              <div className="hero__stat-label">theme tokens</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">MIT</div>
              <div className="hero__stat-label">license</div>
            </div>
          </div>
        </div>
      </section>

      <section className="quickstart">
        <div className="container">
          <h2 className="quickstart__title">Quick start</h2>
          <div className="quickstart__grid">
            <div className="quickstart__card">
              <span className="quickstart__step">1</span>
              <h3 className="quickstart__heading">Install</h3>
              <p className="quickstart__body">npm 패키지로 설치합니다. 새 버전은 npm update로 받습니다.</p>
              <code style={CODE_STYLE}>npm install @309-thingspire/dsg</code>
            </div>
            <div className="quickstart__card">
              <span className="quickstart__step">2</span>
              <h3 className="quickstart__heading">Import the CSS</h3>
              <p className="quickstart__body">
                앱 진입점에서 reset.css와 theme-tokens.css를 한 번 불러옵니다. 다크 모드는 html에
                data-theme=&quot;dark&quot;를 붙이면 켜집니다.
              </p>
              <code style={CODE_STYLE}>import &apos;@309-thingspire/dsg/theme-tokens.css&apos;</code>
            </div>
            <div className="quickstart__card">
              <span className="quickstart__step">3</span>
              <h3 className="quickstart__heading">Use a component</h3>
              <p className="quickstart__body">컴포넌트와 아이콘을 패키지에서 바로 가져다 씁니다.</p>
              <code style={CODE_STYLE}>import {'{ Button }'} from &apos;@309-thingspire/dsg&apos;</code>
            </div>
          </div>
          <p className="quickstart__note">
            소스를 프로젝트에 복사해서 직접 고쳐 쓰려면 CLI를 쓰세요. <Link href="/cli">CLI 사용법 보기</Link>
          </p>
        </div>
      </section>
    </main>
  )
}
