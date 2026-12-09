"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type Matter from "matter-js";
import { asset, site, tiles, type Tile } from "@/lib/data";
import { isMuted, pop, setMuted, thud, unlock, whoosh } from "@/lib/sound";

/*
  The home "drop": the letters of the name fall into a pile, lie there for
  about five seconds, then lift back into a readable word. Brand cards fall
  too and can be thrown around or clicked to open a case study.
  - Any grab or throw pauses the reassembly until things have been still
    for a few seconds.
  - Phones and "reduce motion" get a calm, static layout instead.
*/

const PILE_MS = 5000; // how long the letters lie in a pile
const IDLE_MS = 4000; // quiet time needed after a grab before reassembling
const ASSEMBLE_MS = 900;
const HOLD_MS = 4000; // how long the finished name stays before falling again

type Item = { el: HTMLElement; body: Matter.Body; w: number; h: number; letter: boolean; target?: { x: number; y: number } };

export default function DropHero() {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"loading" | "physics" | "phone" | "static">("loading");
  const dragged = useRef(false);
  const router = useRouter();

  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(calm ? "static" : small ? "phone" : "physics");
  }, []);

  useEffect(() => {
    if ((mode !== "physics" && mode !== "phone") || !box.current) return;
    const phone = mode === "phone";
    let stopped = false;
    let cleanup = () => {};

    (async () => {
      const M = (await import("matter-js")).default;
      await document.fonts?.ready;
      if (stopped || !box.current) return;
      const root = box.current;
      const W = root.clientWidth;
      const H = root.clientHeight;

      const engine = M.Engine.create({ gravity: { x: 0, y: 1.1 } });
      const wall = { isStatic: true, render: { visible: false } };
      M.Composite.add(engine.world, [
        M.Bodies.rectangle(W / 2, H + 50, W * 3, 100, wall),
        M.Bodies.rectangle(-50, H / 2, 100, H * 4, wall),
        M.Bodies.rectangle(W + 50, H / 2, 100, H * 4, wall),
      ]);

      const items: Item[] = [];
      const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));

      // Where the assembled word sits.
      const lw = letters.map((el) => el.offsetWidth);
      const gap = Math.max(4, W * 0.004);
      const total = lw.reduce((a, b) => a + b, 0) + gap * (letters.length - 1);
      let cx = (W - total) / 2;
      const rowY = phone ? Math.max(H * 0.36, 310) : Math.max(H * 0.4, 330);

      letters.forEach((el, i) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight * 0.78;
        const target = { x: cx + w / 2, y: rowY };
        cx += w + gap;
        const body = M.Bodies.rectangle(
          W * 0.15 + Math.random() * W * 0.7,
          -h - i * 90 - Math.random() * 60,
          w * 0.9,
          h,
          { chamfer: { radius: 8 }, restitution: 0.35, friction: 0.4, angle: (Math.random() - 0.5) * 1.2 }
        );
        items.push({ el, body, w, h, letter: true, target });
      });

      cards.forEach((el, i) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const body = M.Bodies.rectangle(
          W * 0.1 + Math.random() * W * 0.8,
          -H * 0.6 - i * 140,
          w,
          h,
          { chamfer: { radius: 14 }, restitution: 0.25, friction: 0.5, angle: (Math.random() - 0.5) * 0.8 }
        );
        items.push({ el, body, w, h, letter: false });
      });

      M.Composite.add(engine.world, items.map((i) => i.body));
      items.forEach((i) => (i.el.style.visibility = "visible"));

      let phase: "pile" | "assembling" | "word" = "pile";
      let phaseStart = performance.now();
      let lastTouch = 0;
      let downAt = { x: 0, y: 0 };
      let assembleFrom: { x: number; y: number; a: number }[] = [];

      const release = () => {
        items.filter((i) => i.letter).forEach((i) => M.Body.setStatic(i.body, false));
        phase = "pile";
        phaseStart = performance.now();
      };

      let mouse: Matter.Mouse | null = null;
      let onDown: (e: PointerEvent) => void = () => {};
      let onMove: (e: PointerEvent) => void = () => {};
      let onUp: (e: PointerEvent) => void = () => {};
      {
      // Mouse: grab and throw. Keep page scrolling working.
      mouse = M.Mouse.create(root);
      const m = mouse as unknown as { element: HTMLElement; mousewheel: EventListener };
      m.element.removeEventListener("wheel", m.mousewheel);
      m.element.removeEventListener("mousewheel", m.mousewheel);
      m.element.removeEventListener("DOMMouseScroll", m.mousewheel);
      const mc = M.MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2 } as Matter.IConstraintDefinition });
      M.Composite.add(engine.world, mc);

      // Native listeners decide "click or drag" instantly (Matter's own events
      // only fire on the next physics step, which is too late for a click).
      onDown = (e: PointerEvent) => {
        unlock();
        downAt = { x: e.clientX, y: e.clientY };
        dragged.current = false;
        lastTouch = performance.now();
      };
      onMove = (e: PointerEvent) => {
        if (e.buttons & 1 && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) {
          dragged.current = true;
          lastTouch = performance.now();
        }
      };
      onUp = (e: PointerEvent) => {
        unlock();
        lastTouch = performance.now();
        if (dragged.current) return;
        const card = (e.target as HTMLElement).closest<HTMLAnchorElement>("[data-card]");
        if (card) router.push(card.dataset.href!);
      };
      root.addEventListener("pointerup", onUp, true);
      root.addEventListener("pointerdown", onDown, true);
      root.addEventListener("pointermove", onMove, true);

      M.Events.on(mc, "mousedown", () => {
        // Grabbing the finished word knocks it down again.
        if (phase !== "pile") {
          const hit = M.Query.point(items.filter((i) => i.letter).map((i) => i.body), mouse!.position);
          if (hit.length) release();
        }
      });
      M.Events.on(mc, "mouseup", () => (lastTouch = performance.now()));
      const drag = M.Events.on as unknown as (o: object, n: string, cb: (e: { body: Matter.Body }) => void) => void;
      drag(mc, "startdrag", () => pop());
      drag(mc, "enddrag", (e) => {
        if (e.body && e.body.speed > 4) whoosh(e.body.speed);
      });

      }
      // Landing sounds, only just after someone throws or shakes things.
      const isLetter = new Set(items.filter((i) => i.letter).map((i) => i.body.id));
      M.Events.on(engine, "collisionStart", (e) => {
        if (!lastTouch || performance.now() - lastTouch > 3500) return;
        e.pairs.forEach(({ bodyA, bodyB }) => {
          const speed = Math.hypot(bodyA.velocity.x - bodyB.velocity.x, bodyA.velocity.y - bodyB.velocity.y);
          thud(speed, isLetter.has(bodyA.id) || isLetter.has(bodyB.id));
        });
      });

      const onShake = () => {
        unlock();
        lastTouch = performance.now();
        whoosh(30);
        release();
        items.forEach((i) =>
          M.Body.setVelocity(i.body, { x: (Math.random() - 0.5) * 30, y: -10 - Math.random() * 18 })
        );
      };
      window.addEventListener("drop:shake", onShake);

      // Shaking the phone shakes the cards. iPhones need permission, asked on the first tap.
      type DM = typeof DeviceMotionEvent & { requestPermission?: () => Promise<string> };
      let lastJolt = 0;
      const onMotion = (e: DeviceMotionEvent) => {
        const a = e.accelerationIncludingGravity ?? e.acceleration;
        if (!a) return;
        const g = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
        const now = performance.now();
        if (g > 24 && now - lastJolt > 900) {
          lastJolt = now;
          onShake();
          try { navigator.vibrate?.(40); } catch {}
        }
      };
      // Listen straight away (Android sends motion without asking); iPhones send it only once allowed.
      window.addEventListener("devicemotion", onMotion);
      const needsAsk = typeof DeviceMotionEvent !== "undefined" && typeof (DeviceMotionEvent as DM).requestPermission === "function";
      const askOnce = () => {
        window.removeEventListener("touchend", askOnce);
        (DeviceMotionEvent as DM).requestPermission?.().catch(() => {});
      };
      if (needsAsk) window.addEventListener("touchend", askOnce);

      const ease = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);

      let raf = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(32, now - last);
        last = now;
        M.Engine.update(engine, dt);

        const quiet = now - lastTouch > IDLE_MS && (!mouse || mouse.button !== 0);
        if (phase === "pile" && now - phaseStart > PILE_MS && quiet) {
          phase = "assembling";
          phaseStart = now;
          assembleFrom = items.filter((i) => i.letter).map((i) => ({ ...i.body.position, a: i.body.angle }));
          items.filter((i) => i.letter).forEach((i) => {
            M.Body.setStatic(i.body, true);
            // Rise through the cards instead of lifting them up.
            i.body.collisionFilter = { group: -1, category: 2, mask: 0 };
          });
        }
        // Loop: after the name has been readable for a while, let it fall again.
        if (phase === "word" && now - phaseStart > HOLD_MS && quiet) {
          release();
          items
            .filter((i) => i.letter)
            .forEach((i) => {
              M.Body.setVelocity(i.body, { x: (Math.random() - 0.5) * 6, y: -2 - Math.random() * 3 });
              M.Body.setAngularVelocity(i.body, (Math.random() - 0.5) * 0.15);
            });
        }
        if (phase === "assembling") {
          const t = Math.min(1, (now - phaseStart) / ASSEMBLE_MS);
          const k = ease(t);
          items
            .filter((i) => i.letter)
            .forEach((i, n) => {
              const f = assembleFrom[n];
              const tg = i.target!;
              M.Body.setPosition(i.body, { x: f.x + (tg.x - f.x) * k, y: f.y + (tg.y - f.y) * k });
              M.Body.setAngle(i.body, f.a * (1 - Math.min(1, t * 1.4)));
            });
          if (t >= 1) {
            phase = "word";
            phaseStart = now;
            items.filter((i) => i.letter).forEach((i) => (i.body.collisionFilter = { group: 0, category: 1, mask: 0xffffffff }));
          }
        }

        items.forEach((i) => {
          const { x, y } = i.body.position;
          i.el.style.transform = `translate(${x - i.w / 2}px, ${y - i.el.offsetHeight / 2}px) rotate(${i.body.angle}rad)`;
        });
        if (!stopped) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("drop:shake", onShake);
        window.removeEventListener("devicemotion", onMotion);
        window.removeEventListener("touchend", askOnce);
        root.removeEventListener("pointerup", onUp, true);
        root.removeEventListener("pointerdown", onDown, true);
        root.removeEventListener("pointermove", onMove, true);
        if (mouse) M.Mouse.clearSourceEvents(mouse);
        M.Engine.clear(engine);
      };
    })();

    // Rebuild on a real resize so the walls and word fit the new size.
    let rt: ReturnType<typeof setTimeout>;
    const w0 = window.innerWidth;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (Math.abs(window.innerWidth - w0) > 60) window.location.reload();
      }, 400);
    };
    window.addEventListener("resize", onResize);

    return () => {
      stopped = true;
      cleanup();
      window.removeEventListener("resize", onResize);
    };
  }, [mode]);

  const letters = site.dropWord.split("");

  if (mode === "static") {
    return (
      <section className="h-full overflow-y-auto px-5 pb-12 pt-28">
        <h1 className="sr-only">{site.name}</h1>
        <p aria-hidden="true" className="font-display text-[17vw] font-extrabold leading-[0.85] tracking-tight text-lime">
          {site.dropWord}
        </p>
        <div className="relative mt-4 h-44"><Intro still /></div>
        <div className="mt-8 grid grid-cols-2 gap-3">
          {tiles.map((c, i) => (
            <Card key={c.slug} c={c} i={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <>
    <section
      ref={box}
      className="relative h-full touch-none select-none overflow-hidden"
      aria-label="Zakariya Sayed. Grab and throw the cards, or click one to open the project."
    >
      <h1 className="sr-only">{site.name}</h1>
      {letters.map((l, i) => (
        <div
          key={i}
          data-letter
          aria-hidden="true"
          className="absolute left-0 top-0 cursor-grab font-display text-[17vw] font-extrabold leading-none text-lime active:cursor-grabbing md:text-[13vw] lg:text-[12.5vw]"
          style={{ visibility: "hidden" }}
        >
          {l}
        </div>
      ))}
      {tiles.map((c, i) => (
        <Card
          key={c.slug}
          c={c}
          i={i}
          floating
          onClick={(e) => {
            if (e.detail !== 0) e.preventDefault();
          }}
        />
      ))}
    </section>
    <Intro />
    </>
  );
}

// How to play with the page, plus the two buttons recruiters need.
function Intro({ still }: { still?: boolean }) {
  const [quiet, setQuiet] = useState(false);
  useEffect(() => setQuiet(isMuted()), []);
  const toggle = () => {
    setMuted(!quiet);
    if (quiet) {
      unlock();
      setTimeout(pop, 80);
    }
    setQuiet(!quiet);
  };
  const btn =
    "pointer-events-auto touch-manipulation rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold shadow-[3px_3px_0_#14141A] sm:text-base";
  return (
    <div className={`pointer-events-none z-30 ${still ? "" : "absolute left-4 right-4 top-[112px] sm:left-8 sm:top-24"}`}>
      {!still && (
        <p className="font-display text-[1.7rem] font-extrabold leading-none tracking-tight text-white sm:text-4xl">
          Grab anything. Throw it!
        </p>
      )}
      <p className="mt-2 text-[15px] font-medium leading-snug text-white sm:text-lg">
        Tap a card to open the project{still ? "." : ", or shake your phone."}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2.5 font-sans sm:gap-3">
        <Link href="/work/" className={`${btn} bg-lime text-ink`}>
          View work
        </Link>
        <a href={asset(site.cv)} target="_blank" rel="noreferrer" className={`${btn} bg-white text-ink`}>
          Download CV
        </a>
        {!still && (
          <button type="button" onClick={toggle} aria-label={quiet ? "Turn sound on" : "Turn sound off"} className={`${btn} bg-ink text-white`}>
            {quiet ? "🔇" : "🔊"}
          </button>
        )}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink sm:hidden">
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          Open to work
        </span>
      </div>
    </div>
  );
}

function Card({
  c,
  i,
  floating,
  onClick,
}: {
  c: Tile;
  i: number;
  floating?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <Link
      href={c.href}
      data-card={floating ? "" : undefined}
      data-href={c.href}
      onClick={onClick}
      draggable={false}
      className={`${
        floating ? "absolute left-0 top-0 w-[150px] cursor-grab p-3 active:cursor-grabbing md:w-[230px] md:p-4" : "block p-4"
      } rounded-2xl border-[3px] border-ink text-ink shadow-[5px_5px_0_#14141A]`}
      style={{ background: c.card, visibility: floating ? "hidden" : undefined }}
    >
      <div className="flex justify-between text-xs font-semibold">
        <span>{String(i + 1).padStart(2, "0")}</span>
        <span>↗</span>
      </div>
      <p className="mt-2 font-display text-lg font-extrabold leading-none md:mt-3 md:text-2xl">{c.brand}</p>
      <p className="mt-1 text-[11px] leading-snug md:mt-1.5 md:text-[13px]">{c.kind}</p>
    </Link>
  );
}
