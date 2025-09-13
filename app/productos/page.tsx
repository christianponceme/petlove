import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Filter } from "lucide-react"

export default function ProductosPage() {
  const productos = [
    {
      id: 1,
      nombre: "Comida Premium para Perros",
      precio: 29.99,
      categoria: "Alimentación",
      rating: 4.8,
      imagen: "/premium-dog-food-bag.png",
      descripcion: "Nutrición completa y balanceada para perros adultos",
      descuento: 15,
    },
    {
      id: 2,
      nombre: "Set de Juguetes para Gatos",
      precio: 15.99,
      categoria: "Juguetes",
      rating: 4.9,
      imagen: "/colorful-cat-toys-set.jpg",
      descripcion: "Diversión garantizada con 5 juguetes diferentes",
    },
    {
      id: 3,
      nombre: "Cama Deluxe para Mascotas",
      precio: 45.99,
      categoria: "Accesorios",
      rating: 4.7,
      imagen: "/comfortable-pet-bed.png",
      descripcion: "Máximo confort con espuma viscoelástica",
    },
    {
      id: 4,
      nombre: "Collar LED de Seguridad",
      precio: 19.99,
      categoria: "Accesorios",
      rating: 4.6,
      imagen: "/led-safety-collar-for-dogs.jpg",
      descripcion: "Collar luminoso recargable para paseos nocturnos",
    },
    {
      id: 5,
      nombre: "Arena Ecológica para Gatos",
      precio: 12.99,
      categoria: "Higiene",
      rating: 4.5,
      imagen: "/eco-friendly-cat-litter.jpg",
      descripcion: "Arena biodegradable con control de olores",
    },
    {
      id: 6,
      nombre: "Transportín de Viaje",
      precio: 89.99,
      categoria: "Transporte",
      rating: 4.8,
      imagen: "/pet-travel-carrier.jpg",
      descripcion: "Transportín homologado para avión y coche",
    },
  ]

  const categorias = ["Todos", "Alimentación", "Juguetes", "Accesorios", "Higiene", "Transporte"]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Nuestros Productos</h1>
          <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto">
            Encuentra todo lo que tu mascota necesita con la mejor calidad y precios
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Categorías:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categorias.map((categoria) => (
                <Badge
                  key={categoria}
                  variant={categoria === "Todos" ? "default" : "secondary"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {categoria}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productos.map((producto) => (
              <Card key={producto.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={producto.imagen || "/placeholder.svg"}
                    alt={producto.nombre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {producto.descuento && (
                    <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
                      -{producto.descuento}%
                    </Badge>
                  )}
                  <Badge variant="secondary" className="absolute top-2 right-2">
                    {producto.categoria}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{producto.nombre}</CardTitle>
                  <CardDescription>{producto.descripcion}</CardDescription>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">€{producto.precio}</span>
                      {producto.descuento && (
                        <span className="text-sm text-muted-foreground line-through">
                          €{(producto.precio / (1 - producto.descuento / 100)).toFixed(2)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 text-sm">{producto.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" size="lg">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Añadir al Carrito
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
