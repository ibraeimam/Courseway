export default function WelcomePanel() {
  return (
    <aside className="bg-[var(--navy)] text-white max-md:h-[230px] max-md:min-h-[230px] max-md:px-6 max-md:py-7 md:min-h-[1024px] md:flex md:flex-col md:px-16 md:py-[52px]">
      <div className="text-[28px] leading-[41px] font-extrabold tracking-[-0.5px] max-md:text-2xl">courseway</div>
      <div className="mt-[154px] text-xs font-bold tracking-[0.8px] text-[#93b4f8] max-md:hidden">YOUR NEXT CHAPTER</div>
      <h1 className="mt-4 max-w-[500px] text-[52px] leading-[1.28] tracking-[-1.8px] max-md:mt-6 max-md:text-[34px] max-md:leading-[1.18]">A clear path to your<br />next semester.</h1>
      <p className="mt-8 max-w-[480px] text-lg leading-[1.45] text-[#d6e4f8] max-md:mt-3 max-md:text-sm">Explore your options. Build your schedule.<br />Move forward with confidence.</p>
      <div className="mt-auto grid gap-[33px] pb-[73px] max-md:hidden">
        {[["01", "Find your courses", "Explore classes that fit your goals."], ["02", "Make it yours", "Register and keep your week balanced."], ["03", "Stay on track", "One place for your whole semester."]].map(([number, title, copy]) =>
          <div className="grid grid-cols-[46px_1fr]" key={number}><div className="pt-1 text-sm font-bold text-[#93b4f8]">{number}</div><div><div className="text-base font-bold">{title}</div><div className="mt-[5px] text-[13px] text-[#d6e4f8]">{copy}</div></div></div>
        )}
      </div>
      <div className="text-[11px] tracking-[0.25px] text-[#d6e4f8] max-md:hidden">STUDENT COURSE REGISTRATION / FALL 2026</div>
    </aside>
  );
}
