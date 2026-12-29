const stories = [
  { category: "BUYING GUIDE", title: "The smarter way to choose your next car", detail: "A practical starting point for making a confident decision.", number: "01" },
  { category: "EXPLAINED", title: "AMT, CVT, DCT or torque converter?", detail: "Understand what each automatic gearbox is actually like to live with.", number: "02" },
  { category: "EV & MOBILITY", title: "Is an electric car right for your everyday drive?", detail: "Look beyond the claimed range and ask the useful questions.", number: "03" },
];

function Arrow() {
  return <span aria-hidden="true" className="ml-2 inline-block transition-transform group-hover:translate-x-1">↗</span>;
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="border-b border-black/10 bg-ink px-5 py-2 text-center text-[10px] font-semibold tracking-[.22em] text-white/65 sm:text-xs">
        INDEPENDENT AUTOMOTIVE STORIES · MADE FOR INDIA
      </div>
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10">
        <a href="#" className="text-xl font-black tracking-[-.08em] sm:text-2xl">CINE<span className="text-[#8a9e20]">WHEELZ</span><span className="ml-1 align-top text-[8px] tracking-normal">®</span></a>
        <nav className="hidden items-center gap-8 text-[11px] font-bold tracking-[.16em] md:flex">
          <a className="hover:opacity-50" href="#stories">STORIES</a>
          <a className="hover:opacity-50" href="#reviews">REVIEWS</a>
          <a className="hover:opacity-50" href="#discover">EXPLORE CARS</a>
        </nav>
        <a href="mailto:cinewheelz@gmail.com" className="border border-black/20 px-4 py-2 text-[10px] font-bold tracking-[.12em] transition hover:bg-ink hover:text-white">GET IN TOUCH ↗</a>
      </header>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-5 pb-16 pt-8 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-12">
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.25em] text-black/50"><span className="h-px w-8 bg-black/40" /> THE INDIAN AUTOMOTIVE JOURNAL</p>
          <h1 className="max-w-3xl text-[clamp(3.5rem,8vw,7.8rem)] font-black leading-[.88] tracking-[-.085em]">DRIVEN BY<br/><span className="text-[#899d20]">CURIOSITY.</span></h1>
          <p className="mt-8 max-w-md text-base leading-7 text-black/60 sm:text-lg">Cars are more than numbers on a spec sheet. Get the stories, honest perspectives and useful detail that help you understand what matters.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#stories" className="group bg-ink px-6 py-4 text-[10px] font-bold tracking-[.16em] text-white transition hover:bg-[#899d20]">EXPLORE THE LATEST<Arrow/></a>
            <a href="#discover" className="border border-black/20 px-6 py-4 text-[10px] font-bold tracking-[.16em] transition hover:border-black">FIND YOUR NEXT CAR</a>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden bg-[#c9cbc4] sm:min-h-[480px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_42%,rgba(255,255,255,.55),transparent_42%),linear-gradient(135deg,#d9dbd4,#aeb3aa)]" />
          <div className="absolute -right-10 top-16 h-64 w-[90%] -rotate-[9deg] rounded-[48%] border-[28px] border-[#222823]/90 shadow-2xl sm:top-20 sm:h-80" />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 text-[9px] font-bold tracking-[.2em] text-black/60"><span className="h-px w-7 bg-black/50"/> A NEW PERSPECTIVE ON THE ROAD</div>
          <div className="absolute right-5 top-5 border border-black/20 px-3 py-2 text-[9px] font-bold tracking-[.2em]">CW / 001</div>
        </div>
      </section>

      <section id="discover" className="bg-ink px-5 py-14 text-white sm:px-10 sm:py-16">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="mb-4 text-[10px] font-bold tracking-[.25em] text-[#d9ff43]">YOUR NEXT MOVE STARTS HERE</p><h2 className="max-w-2xl text-4xl font-black leading-[.98] tracking-[-.06em] sm:text-6xl">MORE THAN A<br/>CAR SEARCH.</h2></div>
          <p className="max-w-sm text-sm leading-6 text-white/55">Research, compare and get to know the cars on your shortlist. The tools are being built to make the decision simpler.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1360px] gap-px bg-white/15 sm:grid-cols-3">
          {[["01","EXPLORE CARS","Browse models, variants and the details that matter."],["02","COMPARE","Put your shortlist side by side before you decide."],["03","PRICE CHECK","Understand estimated on-road costs city by city."]].map(([n,t,d])=><div key={n} className="bg-ink p-6 sm:p-8"><p className="text-xs text-[#d9ff43]">{n}</p><h3 className="mt-8 text-xl font-black tracking-tight">{t}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-white/50">{d}</p><span className="mt-8 inline-block text-xl text-[#d9ff43]">↗</span></div>)}
        </div>
      </section>

      <section id="stories" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
        <div className="mb-10 flex items-end justify-between gap-4"><div><p className="mb-3 text-[10px] font-bold tracking-[.25em] text-[#899d20]">THE CW EDIT</p><h2 className="text-4xl font-black tracking-[-.07em] sm:text-6xl">Worth knowing.</h2></div><span className="pb-2 text-[10px] font-bold tracking-[.15em] text-black/40">STORIES / 001—003</span></div>
        <div className="grid gap-0 border-y border-black/15 md:grid-cols-3 md:divide-x md:divide-black/15">
          {stories.map((s)=><article key={s.number} className="group border-b border-black/15 py-7 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0"><div className="flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.2em] text-[#899d20]">{s.category}</span><span className="text-xs text-black/35">{s.number}</span></div><h3 className="mt-12 max-w-xs text-2xl font-black leading-[1.05] tracking-[-.045em] transition group-hover:text-[#899d20]">{s.title}</h3><p className="mt-4 max-w-xs text-sm leading-6 text-black/55">{s.detail}</p><span className="mt-8 inline-block text-xl">↗</span></article>)}
        </div>
      </section>

      <section id="reviews" className="bg-[#e6e5df] px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1360px] gap-10 md:grid-cols-[1fr_1fr] md:items-center">
          <div><p className="mb-4 text-[10px] font-bold tracking-[.25em] text-[#899d20]">BEHIND THE WHEEL</p><h2 className="text-4xl font-black leading-[.95] tracking-[-.07em] sm:text-6xl">REAL CARS.<br/>REAL CONTEXT.</h2><p className="mt-6 max-w-md text-sm leading-7 text-black/60">From first drives to detailed walkarounds, CineWheelz brings an enthusiast’s eye to the cars shaping India’s roads.</p><a href="https://www.youtube.com/@CineWheelz" target="_blank" rel="noreferrer" className="mt-8 inline-block border-b border-black pb-2 text-[10px] font-bold tracking-[.18em]">WATCH CINEWHEELZ ON YOUTUBE ↗</a></div>
          <div className="relative flex min-h-[280px] items-end overflow-hidden bg-[#b9bcb4] p-7 sm:min-h-[360px] sm:p-10"><div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,.2),transparent_50%),radial-gradient(ellipse_at_70%_70%,#777e73,transparent_55%)]"/><div className="relative"><p className="text-[10px] font-bold tracking-[.2em] text-black/50">CINEWHEELZ / VIDEO JOURNAL</p><p className="mt-3 max-w-sm text-3xl font-black leading-none tracking-[-.06em]">THE DRIVE IS<br/>THE STORY.</p></div><span className="absolute right-7 top-7 text-5xl text-black/25">▶</span></div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-10 text-white sm:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><a href="#" className="text-2xl font-black tracking-[-.08em]">CINE<span className="text-[#d9ff43]">WHEELZ</span></a><p className="mt-3 text-xs text-white/45">Cars, clarity & everything in between.</p></div><div className="text-xs text-white/50"><a className="hover:text-white" href="mailto:cinewheelz@gmail.com">cinewheelz@gmail.com</a><p className="mt-3">© {new Date().getFullYear()} CineWheelz. All rights reserved.</p></div></div>
      </footer>
    </main>
  );
}
