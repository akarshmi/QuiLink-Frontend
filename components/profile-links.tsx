export default function ProfileLinks() {
  return (
    <aside
      aria-label="profile links"
      className="fixed right-4 top-4 z-20 flex flex-col items-center gap-1 sm:right-8 sm:top-8"
    >
      <a
        href="https://github.com/akarshmi"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub profile"
        className="grid h-11 w-11 place-items-center rounded-full focus-visible:outline"
      >
        <span
          aria-hidden="true"
          className="h-9 w-9 rounded-full bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://github.com/akarshmi.png?size=96")',
          }}
        />
      </a>
      <a
        href="https://akarshmi.dev"
        target="_blank"
        rel="noreferrer"
        aria-label="Portfolio"
        className="grid h-11 w-11 place-items-center text-[#a2a2a5] hover:text-[#ededed] focus-visible:outline"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
        </svg>
      </a>
    </aside>
  );
}
