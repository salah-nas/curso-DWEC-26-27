function FormBasico() {
  function mostrarTexto(datos: FormData): void {
    //1. declaro una variable por cada elemento que quiero extraer del formulario
    const texto = datos.get("texto");
    //2. validamos los datos porque todo lo que pongamos en un input es texto
    if (texto === "") {
      console.log("Hola Mundo");
    } else {
      console.log(texto);
    }
  }

  return (
    <form
      action={mostrarTexto}
      className="relative w-full max-w-sm flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl"
    >
      <h2 className="bg-linear-to-r from-violet-400 to-cyan-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
        Formulario
      </h2>

      <input
        type="text"
        name="texto"
        aria-label="texto"
        placeholder="Escribe algo..."
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/20"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-xl bg-linear-to-r from-violet-500 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.02] active:scale-[0.98]"
      >
        Enviar información a la consola
      </button>
      <p className="min-h-5 text-sm text-slate-400"></p>
    </form>
  );
}

export default FormBasico;
