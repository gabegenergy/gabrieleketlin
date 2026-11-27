import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Flower2,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { trpc } from "@/lib/trpc";

const coupleImage = "https://files.manuscdn.com/user_upload_by_module/session_file/310519664057204494/zCJoSyPnpXzgkICE.png";
const eventDate = new Date("2026-12-19T18:30:00-03:00");
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Assembleia+de+Deus+Ministerio+O+Brasil+para+Cristo%2C+Avenida+Joao+Cardoso+de+Almeida%2C+117%2C+Tijuca%2C+Nova+Campina%2C+SP";

function getTimeLeft() {
  const difference = Math.max(eventDate.getTime() - Date.now(), 0);
  const totalSeconds = Math.floor(difference / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

const sceneLinks = [
  ["01", "Abertura", "#inicio"],
  ["02", "Os noivos", "#noivos"],
  ["03", "Nossa história", "#historia"],
  ["04", "O convite", "#convite"],
  ["05", "Presença", "#presenca"],
];

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [menuOpen, setMenuOpen] = useState(false);
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [submitted, setSubmitted] = useState(false);
  const [guestNames, setGuestNames] = useState("");
  const [familyCode, setFamilyCode] = useState(() => new URLSearchParams(window.location.search).get("familia") ?? "");
  const [rsvpError, setRsvpError] = useState("");
  const submitResponse = trpc.families.submitResponse.useMutation();

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedDate = useMemo(
    () =>
      new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "America/Sao_Paulo",
      }).format(eventDate),
    []
  );

  async function handleRsvp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!familyCode.trim()) return;
    setRsvpError("");
    try {
      await submitResponse.mutateAsync({
        token: familyCode.trim(),
        status: attendance === "yes" ? "confirmed" : "declined",
        guestNames: guestNames.trim() || null,
      });
      setSubmitted(true);
    } catch {
      setRsvpError("Este link familiar não foi encontrado. Confira o endereço recebido e tente novamente.");
    }
  }

  return (
    <main className="invite-shell">
      <nav className="topbar" aria-label="Navegação principal">
        <a className="brand-mark" href="#inicio" aria-label="Voltar ao início">
          G <span>&</span> K
        </a>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {sceneLinks.map(([number, label, href]) => (
            <a key={number} href={href} onClick={() => setMenuOpen(false)}>
              <span>{number}</span>{label}
            </a>
          ))}
          <a className="nav-rsvp" href="#presenca" onClick={() => setMenuOpen(false)}>
            Confirmar presença <ArrowUpRight size={14} />
          </a>
        </div>
        <button className="menu-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <section className="hero-scene" id="inicio">
        <div className="hero-grain" />
        <span className="hero-leaf hero-leaf-one">✦</span>
        <span className="hero-leaf hero-leaf-two">❋</span>
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={13} /> convite de casamento <Sparkles size={13} /></p>
          <div className="monogram" aria-label="Monograma G e K">
            <span>G</span><i>&</i><span>K</span>
          </div>
          <p className="monogram-caption">Gabriel <span>•</span> Ketlin</p>
          <h1>O começo de<br /><em>um para sempre.</em></h1>
          <p className="hero-quote">“Antes mesmo dos nossos caminhos se encontrarem, Deus já conhecia a história que escreveria. Hoje, com gratidão em nossos corações, queremos celebrar o início de um novo capítulo.”</p>
          <a className="text-link" href="#convite">Abrir o convite <ArrowDown size={15} /></a>
        </div>
        <div className="hero-visual">
          <div className="image-orbit orbit-a" />
          <div className="image-orbit orbit-b" />
          <div className="hero-image-frame">
            <img src={coupleImage} alt="Gabriel e Ketlin como bonequinhos 3D no bolo de casamento" />
            <span className="frame-label">uma história<br /><strong>feita à mão</strong></span>
          </div>
          <span className="hero-date-stamp">19<br /><small>DEZ</small><br />26</span>
        </div>
        <div className="scroll-cue"><span>role para entrar</span><ArrowDown size={15} /></div>
      </section>

      <section className="intro-scene section-pad" id="noivos">
        <div className="section-kicker"><span>02</span><span className="line" /><span>os noivos</span></div>
        <div className="intro-grid">
          <div className="portrait-card paper-card">
            <div className="portrait-image-wrap"><img src={coupleImage} alt="Retrato 3D dos noivos" /></div>
            <div className="card-note"><span>Gabriel & Ketlin</span><span>desde sempre</span></div>
          </div>
          <div className="intro-copy">
            <p className="eyebrow warm">duas vidas, um caminho</p>
            <h2>Conheça quem<br /><em>vai dizer sim.</em></h2>
            <p>Este espaço foi criado para contar, aos poucos, a história de Gabriel Blum e Ketlin Berlato Rodrigues — com delicadeza, humor e todos os detalhes que fazem este dia ser só deles.</p>
            <div className="future-note"><Flower2 size={19} /><span>Em breve, este cantinho receberá os textos e as fotografias pessoais dos noivos.</span></div>
            <div className="signature">G <span>&</span> K</div>
          </div>
        </div>
      </section>

      <section className="story-scene section-pad" id="historia">
        <div className="section-kicker"><span>03</span><span className="line" /><span>nossa história</span></div>
        <div className="story-heading">
          <p className="eyebrow warm">capítulos por escrever</p>
          <h2>O amor também mora<br /><em>nos pequenos detalhes.</em></h2>
          <p className="muted-copy">A história de vocês vai entrar aqui quando estiver pronta. Por enquanto, deixamos as molduras preparadas para cada capítulo.</p>
        </div>
        <div className="chapter-list">
          {["Capítulo um", "Capítulo dois", "Capítulo três"].map((chapter, index) => (
            <article className="chapter-card" key={chapter}>
              <div className="chapter-number">0{index + 1}</div>
              <div className="chapter-placeholder"><img src={coupleImage} alt={`Gabriel e Ketlin — ${chapter}`} /><span>fotografia do casal</span></div>
              <div className="chapter-copy"><span>{chapter}</span><p>Um espaço reservado para a memória que vocês escolherem guardar.</p></div>
              <ChevronRight size={18} className="chapter-arrow" />
            </article>
          ))}
        </div>
      </section>

      <section className="countdown-scene section-pad">
        <div className="countdown-orb orb-left" />
        <div className="countdown-orb orb-right" />
        <div className="countdown-inner">
          <p className="eyebrow light"><Heart size={13} fill="currentColor" /> esperando o nosso dia</p>
          <h2>Faltam <em>{timeLeft.days} dias</em><br />para o nosso sim.</h2>
          <div className="countdown-numbers" aria-label={`Faltam ${timeLeft.days} dias, ${timeLeft.hours} horas, ${timeLeft.minutes} minutos e ${timeLeft.seconds} segundos`}>
            <div><strong>{pad(timeLeft.days)}</strong><span>dias</span></div><i>:</i>
            <div><strong>{pad(timeLeft.hours)}</strong><span>horas</span></div><i>:</i>
            <div><strong>{pad(timeLeft.minutes)}</strong><span>min</span></div><i>:</i>
            <div><strong>{pad(timeLeft.seconds)}</strong><span>seg</span></div>
          </div>
          <p className="countdown-date">19 de dezembro de 2026 <span>•</span> 18h30</p>
        </div>
        <div className="countdown-character"><img src={coupleImage} alt="Gabriel e Ketlin em miniatura 3D" /></div>
      </section>

      <section className="invite-scene section-pad" id="convite">
        <div className="section-kicker"><span>04</span><span className="line" /><span>o convite oficial</span></div>
        <div className="invite-card">
          <div className="invite-card-top"><span>com a bênção de Deus</span><Flower2 size={17} /></div>
          <p className="eyebrow warm">com carinho, convidamos você</p>
          <h2>Gabriel Blum<br /><span>&</span><br />Ketlin Berlato Rodrigues</h2>
          <div className="invite-rule"><span /> <Heart size={13} fill="currentColor" /> <span /></div>
          <div className="event-details">
            <div><CalendarDays size={18} /><span><b>{formattedDate}</b><small>sábado</small></span></div>
            <div><Clock3 size={18} /><span><b>Às 18h30</b><small>chegue com calma</small></span></div>
            <div><MapPin size={18} /><span><b>Assembleia de Deus – Ministério O Brasil para Cristo</b><small>Av. João Cardoso de Almeida, 117 – Tijuca<br />Nova Campina – SP</small></span></div>
          </div>
          <a className="gold-button" href={mapsUrl} target="_blank" rel="noreferrer">Como chegar <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="gallery-scene section-pad">
        <div className="gallery-heading">
          <div className="section-kicker"><span>05</span><span className="line" /><span>galeria</span></div>
          <h2>Alguns instantes<br /><em>para guardar.</em></h2>
          <p className="muted-copy">As fotografias reais do casal entram aqui na próxima etapa — sem filtros, sem substitutos, só memórias de vocês.</p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-frame tall"><img src={coupleImage} alt="Gabriel e Ketlin — foto vertical" /><span>foto vertical</span><div><small>imagem provisória</small></div></div>
          <div className="gallery-frame wide"><img src={coupleImage} alt="Gabriel e Ketlin — foto horizontal" /><span>foto horizontal</span><div><small>imagem provisória</small></div></div>
          <div className="gallery-frame square"><img src={coupleImage} alt="Gabriel e Ketlin — um momento" /><span>um momento</span><div><small>imagem provisória</small></div></div>
        </div>
      </section>

      <section className="rsvp-scene section-pad" id="presenca">
        <div className="rsvp-copy">
          <div className="section-kicker"><span>06</span><span className="line" /><span>presença</span></div>
          <p className="eyebrow warm">um lugar à mesa</p>
          <h2>Vem celebrar<br /><em>com a gente?</em></h2>
          <p>Como o convite é familiar, uma pessoa responsável pode confirmar a presença de todos por este link exclusivo.</p>
          <div className="deadline"><span>confirmações até</span><strong>15 DEZ 2026</strong></div>
        </div>
        <form className="rsvp-card" onSubmit={handleRsvp}>
          {submitted ? (
            <div className="rsvp-success"><span className="success-icon"><Check size={20} /></span><p className="eyebrow warm">recebemos sua resposta</p><h3>Obrigado por fazer<br />parte desse dia.</h3><p>Em breve, todos os detalhes estarão com vocês.</p><button type="button" className="outline-button" onClick={() => setSubmitted(false)}>Editar resposta</button></div>
          ) : (
            <>
              <div className="form-top"><span>confirmação familiar</span><Heart size={17} /></div>
              <label>Link ou código da família<input value={familyCode} onChange={(event) => setFamilyCode(event.target.value)} placeholder="Ex.: família-blum" required /></label>
              <fieldset><legend>Vocês estarão com a gente?</legend><div className="choice-row"><button type="button" className={attendance === "yes" ? "choice active" : "choice"} onClick={() => setAttendance("yes")}><Check size={15} /> Sim, estaremos</button><button type="button" className={attendance === "no" ? "choice active" : "choice"} onClick={() => setAttendance("no")}><X size={15} /> Não poderemos</button></div></fieldset>
              <label>Nomes de quem participa<textarea value={guestNames} onChange={(event) => setGuestNames(event.target.value)} placeholder="Digite os nomes da família" rows={3} /></label>
              <button className="gold-button full" type="submit" disabled={submitResponse.isPending}>Enviar confirmação <Send size={16} /></button>
              {rsvpError && <p className="form-error">{rsvpError}</p>}
              <small className="privacy-note">Cada família acessa apenas o próprio convite.</small>
            </>
          )}
        </form>
      </section>

      <footer className="closing-scene">
        <div className="closing-content">
          <p className="eyebrow light"><Sparkles size={13} /> até lá <Sparkles size={13} /></p>
          <h2>Será uma alegria<br /><em>compartilhar esse momento</em><br />com vocês!</h2>
          <div className="closing-monogram">G <span>&</span> K</div>
          <p className="closing-small">Gabriel & Ketlin <span>•</span> 19.12.2026</p>
        </div>
        <div className="closing-image"><img src={coupleImage} alt="Gabriel e Ketlin sobre um bolo de casamento" /></div>
      </footer>
      <a className="back-top" href="#inicio" aria-label="Voltar ao topo"><ArrowUp size={17} /></a>
    </main>
  );
}
