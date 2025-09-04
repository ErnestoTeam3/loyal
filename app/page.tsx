export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#7dd3c0] px-4 py-4 fixed top-0 left-0 right-0 z-50 rounded-b-3xl mx-4">
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
              
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Clientes felices
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Cómo funciona
              </a>
            </div>
            <button className="bg-white text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              Agenda un demo
            </button>
          </div>
        </nav>
      </header>

      <div className="pt-20">
        {/* Hero Section */}
        <main className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-5xl md:text-7xl font-normal text-gray-900 mb-6 leading-tight">
            Tarjetas de lealtad
            <br />
            <span
              className="font-black text-gray-900 text-6xl md:text-8xl"
              style={{ fontFamily: "Impact, Arial Black, sans-serif", letterSpacing: "-0.02em" }}
            >
              para gente bonita
            </span>
            <span className="text-red-500 text-6xl md:text-8xl">*</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            * Entiéndase por "Gente bonita" a clientes que aman tu negocio y quieren más de tu producto.
          </p>

          {/* CTA Button */}
          <button className="bg-[#7dd3c0] hover:bg-[#6bc4b0] text-gray-700 font-semibold px-8 py-4 rounded-2xl text-lg transition-colors">
            Obtén Loyal Chimp ahora
          </button>
        </main>

        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2
              className="text-5xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
            >
              Ten felices
              <br />a tus clientes
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              <div className="bg-white p-8 rounded-2xl border border-[#7dd3c0]">
                <div className="flex justify-center mb-4">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Tib9NxT6b5BW1rZtiYCisfqNAvf7ok.png"
                    alt="Heart with hands icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Convierte clientes en fans</h3>
                <p className="text-gray-600 text-sm mb-4">¿Clientes que vuelven? ¡Eso es lealtad salvaje!</p>
                <p className="text-gray-600 text-sm">
                  Con Loyal Chimp, lanza tu propio programa de recompensas directamente en las wallets de iOS y Android.
                </p>
                <p className="text-gray-600 text-sm mt-4">
                  Sin apps extra. Sin complicaciones. Solo recompensas y changos felices.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-[#7dd3c0]">
                <div className="flex justify-center mb-4">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-n2b7gm8gqgLKze1DggR1nUz2H1Xsff.png"
                    alt="Chimp character with crown"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Un programa de lealtad que no da flojera</h3>
                <p className="text-gray-600 text-sm mb-4">Tus clientes ya usan sus wallets...</p>
                <p className="text-gray-600 text-sm">¿Por qué no meter tu negocio ahí también?</p>
                <p className="text-gray-600 text-sm mt-4">
                  Crea tarjetas de fidelidad que viven en sus teléfonos y los hacen volver por más (como chango por
                  banana).
                </p>
                <p className="text-gray-600 text-sm mt-4">Repite conmigo: fácil, rápido, chimp-lemente brillante.</p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-[#7dd3c0]">
                <div className="flex justify-center mb-4">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-idI0omtaHWOnyEQZnd8MQWZT8xLqeK.png"
                    alt="Hand with cupcake icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Tu lealtad, directo a la palma de la mano</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Haz que tu marca esté presente cada vez que abren su celular.
                </p>
                <p className="text-gray-600 text-sm">Con Loyal Chimp, tus recompensas van directo a la wallet:</p>
                <p className="text-gray-600 text-sm mt-4">Sin fricción</p>
                <p className="text-gray-600 text-sm">Sin apps que nadie descarga</p>
                <p className="text-gray-600 text-sm">Con estilo de chango techie</p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-[#7dd3c0]">
                <div className="flex justify-center mb-4">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8fzwtr03XpufCkgBVJz8rX7PU9KC0p.png"
                    alt="Colorful teepee icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Activa tu jungla de clientes</h3>
                <p className="text-gray-600 text-sm mb-4">¿Listo para crecer tu tribu?</p>
                <p className="text-gray-600 text-sm">
                  Loyal Chimp te ayuda a construir relaciones duraderas con tus clientes.
                </p>
                <p className="text-gray-600 text-sm mt-4">
                  Automatiza puntos, redenciones y recordatorios — sin despeinarte.
                </p>
                <p className="text-gray-600 text-sm mt-4">Tu negocio se vuelve más fuerte... y más divertido.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2
              className="text-5xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
            >
              Cómo se come esto
            </h2>
            <p className="text-xl text-gray-600 mb-16">
              El proceso es tan fácil que literalmente un chango podría hacerlo:
            </p>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <h3
                  className="text-4xl font-black text-gray-900 mb-6"
                  style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                >
                  Paso 1
                </h3>
                <h4 className="text-2xl font-bold text-gray-900 mb-6">¡A registrar clientes se ha dicho!</h4>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Tu cliente se registra en un formulario con el look & feel de tu marca — tan tuyo que hasta el
                    chango lo reconoce 🐵.
                  </p>
                  <p>Tú decides qué datos necesitas (nada de lo que no te sirva).</p>
                  <p>
                    Ellos te dicen quiénes son, tú les das razones para volver. Simple, directo y sin perder el estilo.
                  </p>
                  <p>
                    Y lo mejor: en cuanto lo llenan, su pase de lealtad llega directo a su wallet — ya sea iOS o
                    Android.
                  </p>
                  <p>
                    Sin pasos extra, sin enredos. Solo un pase, una sonrisa y un cliente que ya es parte de tu tribu.
                  </p>
                </div>
              </div>
              <div>
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5XsLLAFYIiSQQ1rknkdQa3q8cWezMJ.png"
                  alt="Registro de clientes"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-O5lmtvCEDXRNfFdkV03LHYVI3IDhIA.png"
                alt="Cliente jugando"
                className="w-full"
              />
            </div>
            <div>
              <h2
                className="text-4xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
              >
                Paso 2
              </h2>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">El cliente juega, tú ganas</h3>
              <div className="space-y-4 text-gray-600">
                <p>Tu cliente vuelve, compra, disfruta... y va acumulando progreso para desbloquear su recompensa.</p>
                <p>
                  <strong>Tú defines la dinámica:</strong> puntos por compra, visitas, monto gastado — tú mandas en la
                  jungla.
                </p>
                <p>El cliente ve su avance directo en la wallet, sin apps raras ni registros eternos.</p>
                <p>Y cuando cumple con las condiciones... ¡PAM!</p>
                <p>Recompensa liberada. Cliente feliz. Y tú con alguien que ya quiere volver por más.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-4xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
              >
                Paso 3
              </h2>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">¿Esperabas algo más? Pues sí, pero sin esfuerzo</h3>
              <div className="space-y-4 text-gray-600">
                <p>Solo que todo —sí, TODO— queda guardado en el sistema:</p>
                <p>
                  quién te compró, cuántas veces, cuánto gastó y qué tan cerca está de ganarse esa dulce recompensa.
                </p>
                <p>
                  Puedes acceder a los datos cuando quieras, sin perderte en hojas de cálculo ni en la selva del caos.
                </p>
                <p>Información clara, ordenada y lista para que tomes decisiones como el rey de la jungla.</p>
              </div>
            </div>
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9rbY2wXLBTmP0Ba3Uk23nJ3ABOvu6e.png"
                alt="Análisis de datos"
                className="w-full"
              />
            </div>
          </div>
        </section>

        <footer className="bg-[#7dd3c0] py-8 rounded-t-3xl mx-4">
          <div className="max-w-6xl mx-auto px-4 flex items-center space-x-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2yvn9KKA0JD4lIfHxxM0mEmbCLBq3O.png"
                alt="Loyal Chimp Logo"
                className="w-12 h-12 object-contain"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">Contáctanos</h3>
              <p className="text-gray-700">+52 5518566811</p>
              <p className="text-gray-700">loyal@chimp.mx</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
