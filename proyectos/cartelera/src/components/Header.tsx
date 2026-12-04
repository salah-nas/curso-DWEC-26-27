// Props: el «contrato» del componente. Igual que los parámetros tipados de octubre.
type HeaderProps = {
  title: string;
  subtitle: string;
};

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="bg-indigo-700 px-6 py-8 text-white">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-indigo-100">{subtitle}</p>
    </header>
  );
}
