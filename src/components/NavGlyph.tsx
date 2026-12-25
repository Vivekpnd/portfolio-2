export function NavGlyph({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
      aria-hidden="true"
    >
      {index === 0 ? (
        <path d="M2 19V9L12 3l10 6v10h-7V12H9v7zM3 22h18" />
      ) : index === 1 ? (
        <path d="M2 6V2h4m12 0h4v4M2 18v4h4m12 0h4v-4M6 18q6-9 12 0M15.4 8.5a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0Z" />
      ) : (
        <path d="M2 4h11v7H2zM17 4h5v7h-5zM2 15h5v6H2zM11 15h11v6H11z" />
      )}
    </svg>
  );
}
