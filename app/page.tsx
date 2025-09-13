import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Truck, Shield, Clock } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
                Todo lo que tu <span className="text-primary">mascota</span> necesita
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Descubre nuestra amplia selección de productos de calidad, servicios profesionales y todo el amor que tu
                compañero peludo merece.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/productos">Ver Productos</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <Link href="/servicios">Nuestros Servicios</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img src="/happy-golden-retriever-and-cat-together-in-a-cozy-.jpg" alt="Mascotas felices" className="rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Por qué elegir PetLove?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nos dedicamos a proporcionar la mejor experiencia para ti y tu mascota
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Truck className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Envío Gratuito</CardTitle>
                <CardDescription>Envío gratis en pedidos superiores a 50€</CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Productos de Calidad</CardTitle>
                <CardDescription>Solo trabajamos con las mejores marcas del mercado</CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Atención 24/7</CardTitle>
                <CardDescription>Estamos aquí para ayudarte cuando lo necesites</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Productos Destacados</h2>
            <p className="text-xl text-muted-foreground">Los favoritos de nuestros clientes peludos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative">
                <img
                  src="/premium-dog-food-bag.png"
                  alt="Comida Premium para Perros"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Comida Premium</CardTitle>
                <CardDescription>Nutrición completa para perros adultos</CardDescription>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">€29.99</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm">4.8</span>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative">
                <img
                  src="/colorful-cat-toys-set.jpg"
                  alt="Juguetes para Gatos"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Set de Juguetes</CardTitle>
                <CardDescription>Diversión garantizada para gatos</CardDescription>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">€15.99</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm">4.9</span>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative">
                <img
                  src="/comfortable-pet-bed.png"
                  alt="Cama Cómoda para Mascotas"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Cama Deluxe</CardTitle>
                <CardDescription>Máximo confort para el descanso</CardDescription>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">€45.99</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm">4.7</span>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/productos">Ver Todos los Productos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Lo que dicen nuestros clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription>
                  "Excelente servicio y productos de calidad. Mi perro Max está encantado con su nueva cama."
                </CardDescription>
                <CardTitle className="text-base">- María González</CardTitle>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription>
                  "Envío rápido y atención al cliente excepcional. Definitivamente volveré a comprar."
                </CardDescription>
                <CardTitle className="text-base">- Carlos Ruiz</CardTitle>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription>
                  "Los mejores precios y la mayor variedad. Mis gatos están felices con sus nuevos juguetes."
                </CardDescription>
                <CardTitle className="text-base">- Ana Martín</CardTitle>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
