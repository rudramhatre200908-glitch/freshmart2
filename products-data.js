// ================================
// FreshMart - Product Catalog
// Shared across all pages
// ================================

const CATEGORY_LABELS = {
    fruits: "Fruits",
    vegetables: "Vegetables",
    dairy: "Dairy",
    snacks: "Snacks",
    
    
    groceries: "Groceries"
};

const PRODUCTS = [
    // Fruits
    { id: "apple",     name: "Fresh Apples",   category: "fruits",     price: 120, unit: "kg",    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs7IC8n1zgtQj7p6v5VkWq1l7xfYK1UMhEYK5gXpoq30WcaQhqQIUoQEs&s=10",   badge: "NEW" },
    { id: "banana",    name: "Banana",         category: "fruits",     price: 60,  unit: "dozen", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpazTq8wRPClH1ptz61qGK_PRCw-A_ER_4eEJTelEkOIZvGUrQPcYSckq3&s=10" },
    { id: "orange",    name: "Orange",         category: "fruits",     price: 90,  unit: "kg",    img: "https://tiimg.tistatic.com/fp/1/006/433/natural-fresh-orange-fruits-494.jpg" },
    { id: "grapes",    name: "Green Grapes",   category: "fruits",     price: 110, unit: "kg",    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh6E18zOQ6uclLs2Yjewrd4X6qHLqAT5gEHwAuzcWm3dhrDL6nh8mYQVLq&s=10" },
    

    // Vegetables
    { id: "tomato",    name: "Tomato",         category: "vegetables", price: 40,  unit: "kg",    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThRdZeye9gZmHHpRAZH5ANb99vBT380CoU6mV3OGGho-aI9tO4aKng7do&s=10" },
    { id: "potato",    name: "Potato",         category: "vegetables", price: 30,  unit: "kg",    img: "https://t4.ftcdn.net/jpg/02/75/77/89/360_F_275778955_xxJe5fQvDy5oXbjupdJ162zLwU4sf3kT.jpg" },
    { id: "onion",     name: "Onion",          category: "vegetables", price: 35,  unit: "kg",    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVGiNY_X9yPx3AL-Ptf0WT5knwS2hW2kzJ_1ThWsl5nQ&s=10" },
    { id: "carrot",    name: "Carrot",         category: "vegetables", price: 50,  unit: "kg",    img: "https://images.apollo247.in/momandbaby/Adobe_Stock_104678651_81feab801e/Adobe_Stock_104678651_81feab801e.jpeg" },
    { id: "spinach",   name: "Spinach",        category: "vegetables", price: 25,  unit: "bunch", img: "https://storage.googleapis.com/pluckk/uploads/22876-14.jpg" },

    // Dairy
    { id: "milk",      name: "Milk",           category: "dairy",      price: 35,  unit: "500ml", img: "https://png.pngtree.com/png-clipart/20240619/original/pngtree-a-bottle-in-fresh-splash-milk-png-image_15366664.png" },
    { id: "cheese",    name: "Cheese ",   category: "dairy",      price: 120, unit: "200g",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt5P5T4hZviuJZollAwQJt4UCkMbYGoaNOnrIJxxaZdQfAkNTudElOHbQ&s=10" },
    { id: "butter",    name: "Butter",         category: "dairy",      price: 55,  unit: "100g",  img: "https://kitchenaid.co.nz/cdn/shop/articles/Blog_Images.png?v=1764633169" },
    { id: "yogurt",    name: "Yogurt",         category: "dairy",      price: 30,  unit: "cup",   img: "https://www.daisybeet.com/wp-content/uploads/2024/01/Homemade-Greek-Yogurt-13.jpg" },
    { id: "paneer",    name: "Paneer",         category: "dairy",      price: 90,  unit: "200g",  img: "https://www.bbassets.com/media/uploads/p/l/40096748_3-amul-malai-fresh-paneer.jpg" },

    // Snacks
    { id: "chips",     name: "Potato Chips",   category: "snacks",     price: 20,  unit: "pack",  img: "https://ganguram.com/cdn/shop/files/salted-potato-chips-1_37e0e47f-a4fd-482f-afea-fa834645167e.jpg?v=1756974100&width=480" },
    { id: "biscuits",  name: "Biscuits",       category: "snacks",     price: 25,  unit: "pack",  img: "https://static.toiimg.com/thumb/62403305.cms?width=1200&height=900" },
    { id: "namkeen",   name: "Namkeen Mix",    category: "snacks",     price: 40,  unit: "200g",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTne_3xHTLKzrP7tRmO6Zy6AxQApRNDQ4M8TcexZtIyPFYcmALllUmDZ0k&s=10" },
    { id: "popcorn",   name: "Popcorn",        category: "snacks",     price: 35,  unit: "pack",  img:"https://www.sharmispassions.com/wp-content/uploads/2022/07/butter-popcorn4.jpg" },
    { id: "chocolate", name: "Chocolate Bar",  category: "snacks",     price: 60,  unit: "piece", img: "https://www.quickpantry.in/cdn/shop/products/amul-dark-chocolate-150-g-quick-pantry.jpg?v=1741296247", badge: "NEW" },


    // Groceries
    { id: "rice",      name: "Basmati Rice",   category: "groceries",  price: 550, unit: "5kg",   img: "https://m.media-amazon.com/images/I/61XFtNhIx+L._AC_UF894,1000_QL80_.jpg" },
    { id: "atta",      name: "Wheat Flour",    category: "groceries",  price: 220, unit: "5kg",   img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFvhWj_39PVNoEwmQMKZEbFKosPion57NkVgFcBC0F6bAKDEV3b83ekEpp&s=10" },
    
    { id: "oil",       name: "Olive Oil",  category: "groceries",  price: 180, unit: "1L",    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpFfORwU5T7pGDjYAx_4WmfbLbGkZkiY_GGc2LRijCpMcjnflqX6rPCyU&s=10" },
    { id: "sugar",     name: "Sugar",          category: "groceries",  price: 45,  unit: "kg",    img: "https://www.finedininglovers.co.uk/sites/default/files/body_images/types-of-sugar-brown-sugar%C2%A9iStock.jpg" }
];

function getProductById(id) {
    return PRODUCTS.find(p => p.id === id);
}
