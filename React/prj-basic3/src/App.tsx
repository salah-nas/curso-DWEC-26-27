import FormBasico from "./components/FormBasico";
import Login from "./components/Login";

function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center gap-12 overflow-hidden bg-slate-950 px-6 py-16">
      {/* brillos de fondo difuminados */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-violet-600/30 blur-3xl"></div>
      <div className="pointer-events-none absolute -right-40 -bottom-40 h-[32rem] w-[32rem] rounded-full bg-cyan-500/30 blur-3xl"></div>

      <h1 className="relative max-w-2xl bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-center text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
        Ejemplo del uso del Formulario en React 19
      </h1>

      <div className="relative flex w-full max-w-4xl flex-col items-center justify-center gap-8 md:flex-row md:items-start">
        <FormBasico />
        <Login />
      </div>
    </div>
  );
}

export default App;
