import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Scissors, Heart, Stethoscope, GraduationCap, Car, Clock, CheckCircle } from "lucide-react"

export default function ServiciosPage() {
  const servicios = [
    {
      id: 1,
      nombre: "Peluquería Canina",
      precio: "Desde €25",
      icono: Scissors,
      descripcion: "Corte, baño y arreglo completo para tu perro",
      duracion: "1-2 horas",
      incluye: ["Baño con champú premium", "Corte personalizado", "Limpieza de oídos", "Corte de uñas"],
      imagen: "/placeholder-s6mhq.png",
    },
    {
      id: 2,
      nombre: "Consulta Veterinaria",
      precio: "Desde €40",
      icono: Stethoscope,
      descripcion: "Revisiones y consultas con veterinarios especializados",
      duracion: "30-45 min",
      incluye: ["Examen físico completo", "Consulta especializada", "Recomendaciones", "Certificado de salud"],
      imagen: "/placeholder-qgdpm.png",
    },
    {
      id: 3,
      nombre: "Entrenamiento",
      precio: "Desde €60",
      icono: GraduationCap,
      descripcion: "Clases de obediencia y comportamiento",
      duracion: "1 hora",
      incluye: ["Evaluación inicial", "Plan personalizado", "Técnicas positivas", "Seguimiento continuo"],
      imagen: "/dog-training-session-with-professional-trainer.jpg",
    },
    {
      id: 4,
      nombre: "Cuidado a Domicilio",
      precio: "Desde €20/día",
      icono: Heart,
      descripcion: "Cuidado profesional en tu hogar",
      duracion: "Flexible",
      incluye: ["Alimentación", "Paseos", "Compañía", "Reporte diario"],
      imagen: "/pet-sitter-caring-for-dog-at-home.jpg",
    },
    {
      id: 5,
      nombre: "Transporte de Mascotas",
      precio: "Desde €15",
      icono: Car,
      descripcion: "Servicio de transporte seguro y cómodo",
      duracion: "Variable",
      incluye: ["Vehículo adaptado", "Conductor especializado", "Seguro incluido", "Seguimiento GPS"],
      imagen: "/pet-transportation-service-vehicle.jpg",
    },
    {
      id: 6,
      nombre: "Guardería Diurna",
      precio: "Desde €30/día",
      icono: Clock,
      descripcion: "Cuidado diurno con socialización y juegos",
      duracion: "8 horas",
      incluye: ["Supervisión constante", "Actividades grupales", "Comidas incluidas", "Fotos del día"],
      imagen: "/pet-daycare-facility-with-dogs-playing.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto">
            Servicios profesionales para el bienestar y cuidado de tu mascota
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {servicios.map((servicio) => {
              const IconComponent = servicio.icono
              return (
                <Card key={servicio.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="aspect-video md:aspect-square relative">
                      <img
                        src={servicio.imagen || "/placeholder.svg"}
                        alt={servicio.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{servicio.nombre}</h3>
                          <p className="text-primary font-semibold">{servicio.precio}</p>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4">{servicio.descripcion}</p>

                      <div className="flex items-center space-x-2 mb-4">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Duración: {servicio.duracion}</span>
                      </div>

                      <div className="space-y-2 mb-6">
                        <h4 className="font-semibold text-sm">Incluye:</h4>
                        <ul className="space-y-1">
                          {servicio.incluye.map((item, index) => (
                            <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-3 w-3 text-primary" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button className="w-full">Reservar Cita</Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Necesitas un servicio personalizado?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contáctanos y crearemos un plan de cuidado específico para tu mascota
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Contactar Ahora
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              Ver Precios Completos
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
