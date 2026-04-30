type Product = {
  id: number
  price: number
  rating: number
  brand: string
  name: string
  toString?: () => string
  url?: string
}

function ProductA(id: number, price: number, rating: number, brand: string, name: string): Product {
  return {
    id,
    price,
    rating,
    brand,
    name,
    toString() {
      return this.brand + ": " + this.name
    }
  }
}

class ProductB implements Product {
  id: number
  price: number
  rating: number
  brand: string
  name: string
  url?: string

  constructor(id: number, price: number, rating: number, brand: string, name: string) {
    this.id = id
    this.price = price
    this.rating = rating
    this.brand = brand
    this.name = name
  }

  toString(): string {
    return this.brand + ": " + this.name
  }
}

const urls = [
  "https://m.media-amazon.com/images/I/513DZ5zwCiL._AC_UY575_.jpg",
  "https://m.media-amazon.com/images/I/61smfbfj6WS._AC_UX575_.jpg",
  "https://m.media-amazon.com/images/I/61KKDNRxkIL._AC_UX575_.jpg",
  "https://m.media-amazon.com/images/I/61Acku41SwL._AC_UX575_.jpg",
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/da257c6f-fe36-4465-9792-32f15b1c2887/phantom-gt2-academy-flyease-easy-on-off-multi-ground-soccer-cleats-8vkqJ4.png",
  "https://m.media-amazon.com/images/I/814xp34gtcL._AC_UX575_.jpg"
]

const ar: Product[] = []

ar.push(ProductA(1, 65.09, 4.7, "Under Armour", "Charged Assert 8 Running Shoe"))
ar.push(ProductA(2, 239.89, 4.6, "Nike", "Jordan 1 Mid Igloo"))
ar.push(ProductA(3, 49.79, 4.3, "Puma", "Roma Basic Sneaker"))

ar.push(new ProductB(4, 47.98, 4.7, "Adidas", "Grand Court Sneaker"))
ar.push(new ProductB(5, 80.00, 1.0, "Nike", "Phantom GT Academy Flyease"))
ar.push(new ProductB(6, 49.99, 4.8, "Crocs", "Classic Clog"))

for (let i = 0; i < ar.length; i++) {
  ar[i].url = urls[i]
}

let selectedBrands: string[] = ["Adidas", "Crocs", "Nike", "Puma", "Under Armour"]

function check(brand: string): void {
  if (selectedBrands.includes(brand)) {
    selectedBrands = selectedBrands.filter(b => b !== brand)
  } else {
    selectedBrands.push(brand)
  }

  update()
}

function getCartCost(): number {
  const cart = ar.filter(p => p.id <= 3)
  const total = cart.reduce((sum, product) => sum + product.price, 0)
  return total
}

function updateCartCost(): void {
  const cartCostSpan = document.getElementById("cartCost") as HTMLSpanElement
  cartCostSpan.textContent = getCartCost().toFixed(2)
}

function update(): void {
  const ratingSelect = document.getElementById("rating") as HTMLSelectElement
  const priceSelect = document.getElementById("price") as HTMLSelectElement
  const sortSelect = document.getElementById("sortBy") as HTMLSelectElement
  const imageCheckbox = document.getElementById("showImages") as HTMLInputElement
  const borderCheckbox = document.getElementById("showBorder") as HTMLInputElement
  const mainDiv = document.getElementById("main") as HTMLDivElement

  const minRating = Number(ratingSelect.value)
  const maxPrice = Number(priceSelect.value)
  const sortBy = sortSelect.value
  const showImages = imageCheckbox.checked
  const showBorder = borderCheckbox.checked

  let filteredProducts = ar.filter(product =>
    product.rating >= minRating &&
    product.price <= maxPrice &&
    selectedBrands.includes(product.brand)
  )

  if (sortBy === "priceLowHigh") {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortBy === "priceHighLow") {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sortBy === "ratingHighLow") {
    filteredProducts.sort((a, b) => b.rating - a.rating)
  } else if (sortBy === "ratingThenCheapest") {
    filteredProducts.sort((a, b) => {
      if (b.rating !== a.rating) {
        return b.rating - a.rating
      }
      return a.price - b.price
    })
  } else if (sortBy === "nameAZ") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === "brandAZ") {
    filteredProducts.sort((a, b) => a.brand.localeCompare(b.brand))
  }

  mainDiv.innerHTML = ""

  for (const product of filteredProducts) {
    const card = document.createElement("div")
    card.className = "product"

    if (showBorder) {
      card.classList.add("with-border")
    }

    if (showImages && product.url) {
      const img = document.createElement("img")
      img.src = product.url
      img.alt = product.name
      card.appendChild(img)
    }

    const title = document.createElement("h3")
    title.textContent = product.brand
    card.appendChild(title)

    const name = document.createElement("p")
    name.textContent = "Name: " + product.name
    card.appendChild(name)

    const price = document.createElement("p")
    price.textContent = "Price: $" + product.price.toFixed(2)
    card.appendChild(price)

    const rating = document.createElement("p")
    rating.textContent = "Rating: " + product.rating
    card.appendChild(rating)

    mainDiv.appendChild(card)
  }

  updateCartCost()
}

update()

;(window as any).update = update
;(window as any).check = check