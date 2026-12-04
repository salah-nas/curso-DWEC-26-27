import { useActionState } from "react";

function Login() {
  //react lllama a esta funcion cuando envias el formulario
  function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
    const usuario = datos.get("usuario");
    const clave = datos.get("clave");

    //usamos credenciales ficticias de prueba
    if (usuario === "root" && clave === "1234") {
      return "Bienvenido, root";
    }

    return "Usuario o contraseña incorrectos";
  }

  // useActionState es un hook que permite obtener los elementos del formulario y guardarlos en variables
  //- mensaje -- contiene el texto que devolvi� la funci�n a ejecutar
  //- enviar --> es la funci�n que conectamos al formulario
  //- valor_inicial --> es el mensaje inicial antes del primer intento
  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  return (
    <form
      action={enviar}
      className="relative w-full max-w-sm flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl"
    >
      <h2 className="bg-linear-to-r from-violet-400 to-cyan-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
        Iniciar sesión
      </h2>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-300">
        Usuario
        <input
          type="text"
          name="usuario"
          required
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/20"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-300">
        Password
        <input
          type="password"
          name="clave"
          required
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/20"
        />
      </label>

      {/* al pulsar entrar automaticamente se ejecuta la accion de enviar */}
      <button
        type="submit"
        className="cursor-pointer rounded-xl bg-linear-to-r from-violet-500 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.02] active:scale-[0.98]"
      >
        Entrar
      </button>

      {/* aqui aparecera un comentario si el login es correcto o no */}
      <p className="min-h-5 text-sm text-slate-400">{mensaje}</p>
    </form>
  );
}

export default Login;
