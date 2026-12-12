// Movimento do site: GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath) + Lenis.
// Tudo respeita prefers-reduced-motion: sem animação, o conteúdo aparece direto.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Borda do cabeçalho depois de rolar
const marcarRolagem = () => document.documentElement.classList.toggle('rolou', window.scrollY > 8);
marcarRolagem();
window.addEventListener('scroll', marcarRolagem, { passive: true });

if (!reduzido) {
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  document.fonts.ready.then(() => {
    // Títulos entram linha a linha, por máscara
    document.querySelectorAll<HTMLElement>('[data-titulo]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (s) =>
          gsap.from(s.lines, {
            yPercent: 105,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
      });
    });
  });

  // Blocos sobem de leve quando entram na tela, em grupo
  ScrollTrigger.batch('[data-revela]', {
    start: 'top 90%',
    once: true,
    onEnter: (itens) => gsap.to(itens, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07 }),
  });

  // Números contam até o valor final
  document.querySelectorAll<HTMLElement>('[data-conta]').forEach((el) => {
    const alvo = Number(el.dataset.conta);
    const casas = Number(el.dataset.casas ?? 0);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: alvo,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = obj.v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })),
    });
  });

  // Linhas de processo desenhadas conforme a rolagem
  document.querySelectorAll<SVGPathElement>('[data-traco]').forEach((p) => {
    gsap.fromTo(p, { drawSVG: '0%' }, {
      drawSVG: '100%',
      ease: 'none',
      scrollTrigger: { trigger: p.closest('section') ?? p, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
    });
  });

  // Diagrama da capa: desenha as ligações e depois faz os pacotes circularem
  const diagrama = document.querySelector('[data-diagrama]');
  if (diagrama) {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.from(diagrama.querySelectorAll('[data-no]'), { opacity: 0, y: 8, duration: 0.5, stagger: 0.06, ease: 'power2.out' })
      .from(diagrama.querySelectorAll('[data-ligacao]'), { drawSVG: '0%', duration: 0.9, stagger: 0.08, ease: 'power2.inOut' }, '-=0.3')
      .from(diagrama.querySelectorAll('[data-cota]'), { opacity: 0, duration: 0.4, stagger: 0.05 }, '-=0.4');

    diagrama.querySelectorAll<SVGElement>('[data-pacote]').forEach((pacote, i) => {
      const caminho = diagrama.querySelector<SVGPathElement>(`#${pacote.dataset.pacote}`);
      if (!caminho) return;
      gsap.set(pacote, { opacity: 0 });
      tl.add(
        gsap.timeline({ repeat: -1, repeatDelay: 1.2 + (i % 3) * 0.7 })
          .set(pacote, { opacity: 1 })
          .to(pacote, {
            motionPath: { path: caminho, align: caminho, alignOrigin: [0.5, 0.5], start: pacote.dataset.reverso ? 1 : 0, end: pacote.dataset.reverso ? 0 : 1 },
            duration: 1.6,
            ease: 'power1.inOut',
          })
          .set(pacote, { opacity: 0 }),
        1.4 + i * 0.45,
      );
    });

    // Contador de pedidos sincronizados no rodapé do diagrama
    const contador = diagrama.querySelector('[data-sincronizados]');
    if (contador) {
      let n = 1284;
      setInterval(() => {
        n += 1 + Math.floor(Math.random() * 3);
        contador.textContent = n.toLocaleString('pt-BR');
      }, 1700);
    }
  }
} else {
  document.querySelectorAll<HTMLElement>('[data-conta]').forEach((el) => {
    const casas = Number(el.dataset.casas ?? 0);
    el.textContent = Number(el.dataset.conta).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  });
}
