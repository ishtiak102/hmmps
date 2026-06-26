// Hossains Computer Website Application Script
// Contains actual stock database of 43 items, dynamic rendering, translation dictionaries, modal popups, and carousel slider.

// 1. COMPREHENSIVE PRODUCT DATABASE
const PRODUCT_DATABASE = [
  // --- HP Laptops ---
  {
    id: "hp-840-g7",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 840 G7",
    specs: "Core i5 10th Gen, 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "90 Days",
    price: 33000,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-840-g8",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 840 G8",
    specs: "Core i5 11th Gen, 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "90 Days",
    price: 36200,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-845-g8",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 845 G8",
    specs: "Ryzen 5 Pro 5650U, 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "90 Days",
    price: null, // Contact us
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-640-g9",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 640 G9",
    specs: "Core i5 12th Gen, 16GB/ 512GB 14\"",
    status: "In stock",
    warranty: "90 Days",
    price: 47000,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-745-g5",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 745 G5",
    specs: "Ryzen 5 2500U, 8GB/ 256GB 14\" (Graphics 1GB)",
    status: "In stock",
    warranty: "30 Days",
    price: 24500,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-probook-450-g7",
    brand: "HP",
    category: "laptop",
    model: "ProBook 450 G7",
    specs: "Core i5 10th Gen, 8GB/ 256GB 15.6\" (Graphics 2GB)",
    status: "In stock",
    warranty: "30 Days",
    price: 34000,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-pavilion-14-dv",
    brand: "HP",
    category: "laptop",
    model: "Pavilion 14-dv0553tu",
    specs: "Core i7 11th Gen, 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "30 Days",
    price: 35000,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-zbook-14u-g6-i5",
    brand: "HP",
    category: "laptop",
    model: "Zbook 14u G6",
    specs: "Core i5 8th Gen, 8GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-zbook-14u-g6-i7",
    brand: "HP",
    category: "laptop",
    model: "Zbook 14u G6",
    specs: "Core i7-8th Gen 8GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-zbook-14u-g5-i7",
    brand: "HP",
    category: "laptop",
    model: "Zbook 14u G5",
    specs: "Core i7-8th Gen 8GB/ 256GB 14\" (2GB Dedicated)",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-zbook-14u-g6-i7-4gb",
    brand: "HP",
    category: "laptop",
    model: "Zbook 14u G6",
    specs: "Intel Core i7-8th Gen 8GB/ 256GB 14\" (4GB Dedicated)",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-elitebook-845-g7",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 845 G7",
    specs: "AMD Ryzen-5 Pro 4650U 8GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-elitebook-835-g8",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 835 G8",
    specs: "AMD Ryzan-5 Pro 4650U 8GB/ 256GB 13.3\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-elitebook-1040-g8",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 1040 G8",
    specs: "Intel Core i5-11th Gen 16GB/ 512GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-dragonfly-g2",
    brand: "HP",
    category: "laptop",
    model: "Elite Dragonfly G2",
    specs: "Intel Core i5-11th Gen 16GB/ 512GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-elitebook-850-g7",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 850 G7",
    specs: "Intel Core i5-10th Gen 16GB/ 256GB 15.6\"",
    status: "3 Hour",
    warranty: "90 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-elitebook-850-g8",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 850 G8",
    specs: "Intel Core i5-11th Gen 16GB/ 256GB 15.6\"",
    status: "3 Hour",
    warranty: "90 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-elitebook-755-g5",
    brand: "HP",
    category: "laptop",
    model: "EliteBook 755 G5",
    specs: "AMD Ryzen 5pro 2500u 8GB/ 256GB 15.6\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  {
    id: "hp-zbook-15u-g6",
    brand: "HP",
    category: "laptop",
    model: "Zbook 15U G6",
    specs: "Intel Core i7-8th Gen 8GB/ 256GB 15.6\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/elitebook.png"
  },
  
  // --- Lenovo Laptops ---
  {
    id: "lenovo-t14",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad T14",
    specs: "Core i5 10th Gen, 16GB/ 256GB 14\"",
    status: "In stock",
    warranty: "90 Days",
    price: 34500,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-t490",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad T490",
    specs: "Intel Core i5-8th Gen 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "30 Days",
    price: 26800,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-t480",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad T480",
    specs: "Intel Core i5-8th Gen 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "30 Days",
    price: 25800,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-t470",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad T470",
    specs: "Intel Core i5-6th Gen 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "30 Days",
    price: 21800,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-x1-yoga-g6",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad X1 Yoga Gen 6",
    specs: "Core I5 11th GEN 16GB /512GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-x1-yoga-g3",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad X1-Yoga",
    specs: "Intel Core i7-8th Gen 16GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-x1-carbon-g6-8gb",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad X1 Carbon",
    specs: "Intel Core i5-8th Gen 8GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-x1-carbon-g6-16gb",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad X1 Carbon",
    specs: "Intel Core i5-8th Gen 16GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/thinkpad.png"
  },
  {
    id: "lenovo-x1-carbon-g10",
    brand: "Lenovo",
    category: "laptop",
    model: "ThinkPad X1 Carbon",
    specs: "Intel Core i5-10th Gen 16GB/ 256GB 14\"",
    status: "3 Hour",
    warranty: "90 Days",
    price: null,
    image: "assets/images/thinkpad.png"
  },
  
  // --- Dell Laptops ---
  {
    id: "dell-latitude-3420",
    brand: "Dell",
    category: "laptop",
    model: "Latitude 3420 (Fiber Body)",
    specs: "Intel Core i5-11th Gen 8GB/ 256GB 14\"",
    status: "In stock",
    warranty: "90 Days",
    price: 31500,
    image: "assets/images/dell.png"
  },
  
  // --- Microsoft Laptops ---
  {
    id: "ms-surface-laptop-3",
    brand: "Microsoft",
    category: "laptop",
    model: "Surface Laptop 3",
    specs: "Core i7-10th Gen 16GB/ 256GB",
    status: "3 Hour",
    warranty: "30 Days",
    price: "Call for Price", // Specialty string
    image: "assets/images/surface.png"
  },
  {
    id: "ms-surface-laptop-4",
    brand: "Microsoft",
    category: "laptop",
    model: "Surface Laptop 4",
    specs: "AMD Ryzen 5 Surface Edition 16GB/ 256GB",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/surface.png"
  },
  {
    id: "ms-surface-laptop-3-15",
    brand: "Microsoft",
    category: "laptop",
    model: "Surface Laptop 3",
    specs: "Core i7-10th Gen 16GB/ 256GB 15\"",
    status: "3 Hour",
    warranty: "30 Days",
    price: null,
    image: "assets/images/surface.png"
  },
  
  // --- Mini PC ---
  {
    id: "minipc-m93p",
    brand: "Lenovo",
    category: "minipc",
    model: "Mini PC M93p",
    specs: "i5-4th Gen 8/256GB SSD",
    status: "3 Hour",
    warranty: "90 Days",
    price: 12500,
    image: "assets/images/minipc.png"
  },
  {
    id: "minipc-m700",
    brand: "Lenovo",
    category: "minipc",
    model: "Mini PC M700",
    specs: "i5-6th Gen 8/256GB SSD",
    status: "3 Hour",
    warranty: "90 Days",
    price: 17500,
    image: "assets/images/minipc.png"
  },
  {
    id: "minipc-m920q",
    brand: "Lenovo",
    category: "minipc",
    model: "Mini PC M920q",
    specs: "i5-9th Gen 8/256GB SSD",
    status: "3 Hour",
    warranty: "90 Days",
    price: 27500,
    image: "assets/images/minipc.png"
  },
  {
    id: "minipc-optiplex-7070",
    brand: "Dell",
    category: "minipc",
    model: "Optiplex 7070 Mini PC",
    specs: "i5-8th Gen 8/256GB SSD",
    status: "3 Hour",
    warranty: "90 Days",
    price: 26500,
    image: "assets/images/minipc.png"
  },
  
  // --- Laptop Adapters ---
  {
    id: "adapter-hp-blue",
    brand: "HP",
    category: "adapter",
    model: "HP Blue Pin 65W Charger",
    specs: "65W output, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 1000,
    image: "assets/images/adapter.png"
  },
  {
    id: "adapter-hp-typec",
    brand: "HP",
    category: "adapter",
    model: "HP Type-C 65W Charger",
    specs: "65W output, Type-C interface, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 1400,
    image: "assets/images/adapter.png"
  },
  {
    id: "adapter-lenovo-typec",
    brand: "Lenovo",
    category: "adapter",
    model: "Lenovo Type-C 65W Charger",
    specs: "65W output, Type-C interface, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 1400,
    image: "assets/images/adapter.png"
  },
  {
    id: "adapter-lenovo-usb",
    brand: "Lenovo",
    category: "adapter",
    model: "Lenovo USB 65W Charger",
    specs: "65W output, rectangular USB pin, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 1150,
    image: "assets/images/adapter.png"
  },
  {
    id: "adapter-dell-big",
    brand: "Dell",
    category: "adapter",
    model: "Dell Big Pin 65W Charger",
    specs: "65W output, large barrel connector, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 1350,
    image: "assets/images/adapter.png"
  },
  {
    id: "adapter-dell-typec",
    brand: "Dell",
    category: "adapter",
    model: "Dell Type-C 65W Charger",
    specs: "65W output, Type-C interface, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 1550,
    image: "assets/images/adapter.png"
  },
  {
    id: "adapter-ms-surface",
    brand: "Microsoft",
    category: "adapter",
    model: "Microsoft Surface 65W Charger",
    specs: "65W output, magnetic connector, One Year Warranty",
    status: "In stock",
    warranty: "365 Days",
    price: 2000,
    image: "assets/images/adapter.png"
  }
];

// 2. BENGALI TRANSLATION DICTIONARY
const TRANSLATION_DICTIONARY = {
  // Brands & Categories
  "HP": "এইচপি",
  "Lenovo": "লেনোভো",
  "Dell": "ডেল",
  "Microsoft": "মাইক্রোসফট",
  "HP EliteBook": "এইচপি এলিটবুক",
  "HP ProBook": "এইচপি প্রোবুক",
  "HP Pavilion": "এইচপি প্যাভিলিয়ন",
  "HP Zbook": "এইচপি জেডবুক",
  "Elite Dragonfly G2": "এলিট ড্রাগনফ্লাই জি২",
  "Lenovo ThinkPad": "লেনোভো থিংকপ্যাড",
  "Lenovo Thinkpad": "লেনোভো থিংকপ্যাড",
  "Lenovo X1 Yoga": "লেনোভো এক্স১ যোগা",
  "Lenovo Mini PC": "লেনোভো মিনি পিসি",
  "Dell Latitude": "ডেল ল্যাটিটিউড",
  "Dell Optiplex": "ডেল অপটিপ্লেক্স",
  "Microsoft Surface Laptop": "মাইক্রোসফট সারফেস ল্যাপটপ",
  "Microsoft Surface": "মাইক্রোসফট সারফেস",
  "Mini PC": "মিনি পিসি",
  
  // Specific Models & Names
  "EliteBook 840 G7": "এলিটবুক ৮৪০ জি৭",
  "EliteBook 840 G8": "এলিটবুক ৮৪০ জি৮",
  "EliteBook 845 G8": "এলিটবুক ৮৪৫ জি৮",
  "EliteBook 640 G9": "এলিটবুক ৬৪০ জি৯",
  "EliteBook 745 G5": "এলিটবুক ৭৪৫ জি৫",
  "ProBook 450 G7": "প্রোবুক ৪৫০ জি৭",
  "Pavilion 14-dv0553tu": "প্যাভিলিয়ন ১৪-ডিভি০৫৫৩টিইউ",
  "Zbook 14u G6": "জেডবুক ১৪ইউ জি৬",
  "Zbook 14u G5": "জেডবুক ১৪ইউ জি৫",
  "EliteBook 845 G7": "এলিটবুক ৮৪৫ জি৭",
  "EliteBook 835 G8": "এলিটবুক ৮৩৫ জি৮",
  "EliteBook 1040 G8": "এলিটবুক ১০৪০ জি৮",
  "EliteBook 850 G7": "এলিটবুক ৮৫০ জি৭",
  "EliteBook 850 G8": "এলিটবুক ৮৫০ জি৮",
  "EliteBook 755 G5": "এলিটবুক ৭৫৫ জি৫",
  "Zbook 15U G6": "জেডবুক ১৫ইউ জি৬",
  "ThinkPad T14": "থিংকপ্যাড টি১৪",
  "ThinkPad T490": "থিংকপ্যাড টি৪৯০",
  "ThinkPad T480": "থিংকপ্যাড টি৪৮০",
  "ThinkPad T470": "থিংকপ্যাড টি৪৭০",
  "ThinkPad X1 Yoga Gen 6": "থিংকপ্যাড এক্স১ যোগা জেন ৬",
  "ThinkPad X1-Yoga": "থিংকপ্যাড এক্স১-যোগা",
  "ThinkPad X1 Carbon": "থিংকপ্যাড এক্স১ কার্বন",
  "Latitude 3420 (Fiber Body)": "ল্যাটিটিউড ৩৪২০ (ফাইবার বডি)",
  "Surface Laptop 3": "সারফেস ল্যাপটপ ৩",
  "Surface Laptop 4": "সারফেস ল্যাপটপ ৪",
  "Mini PC M93p": "মিনি পিসি এম৯৩পি",
  "Mini PC M700": "মিনি পিসি এম৭০০",
  "Mini PC M920q": "মিনি পিসি এম৯২০কিউ",
  "Optiplex 7070 Mini PC": "অপটিপ্লেক্স ৭০৭০ মিনি পিসি",
  "HP Blue Pin 65W Charger": "এইচপি ব্লু পিন ৬৫ওয়াট চার্জার",
  "HP Type-C 65W Charger": "এইচপি টাইপ-সি ৬৫ওয়াট চার্জার",
  "Lenovo Type-C 65W Charger": "লেনোভো টাইপ-সি ৬৫ওয়াট চার্জার",
  "Lenovo USB 65W Charger": "লেনোভো ইউএসবি ৬৫ওয়াট চার্জার",
  "Dell Big Pin 65W Charger": "ডেল বিগ পিন ৬৫ওয়াট চার্জার",
  "Dell Type-C 65W Charger": "ডেল টাইপ-সি ৬৫ওয়াট চার্জার",
  "Microsoft Surface 65W Charger": "মাইক্রোসফট সারফেস ৬৫ওয়াট চার্জার",

  // Warranty periods
  "90 Days": "৯০ দিন",
  "30 Days": "৩০ দিন",
  "365 Days": "৩৬৫ দিন",
  "1 Year Warranty": "১ বছর ওয়ারেন্টি",
  "One Year Warranty": "১ বছরের ওয়ারেন্টি",

  // Availability / delivery badges
  "In stock": "স্টকে আছে",
  "3 Hour": "৩ ঘণ্টা ডেলিভারি",

  // Specifications translation parts
  "Core i5 10th Gen": "কোর আই৫ ১০ম জেন",
  "Core i5 11th Gen": "কোর আই৫ ১১তম জেন",
  "Ryzen 5 Pro 5650U": "রাইজেন ৫ প্রো ৫৬৫০ইউ",
  "Core i5 12th Gen": "কোর আই৫ ১২তম জেন",
  "Ryzen 5 2500U": "রাইজেন ৫ ২৫০০ইউ",
  "Core i7 11th Gen": "কোর আই৭ ১১তম জেন",
  "Core i5 8th Gen": "কোর আই৫ ৮ম জেন",
  "Core i7-8th Gen": "কোর আই৭ ৮ম জেন",
  "2GB Dedicated": "২ জিবি ডেডিকেটেড গ্রাফিক্স",
  "4GB Dedicated": "৪ জিবি ডেডিকেটেড গ্রাফিক্স",
  "AMD Ryzen-5 Pro 4650U": "এএমডি রাইজেন ৫ প্রো ৪৬৫০ইউ",
  "AMD Ryzan-5 Pro 4650U": "এএমডি রাইজেন ৫ প্রো ৪৬৫০ইউ",
  "Intel Core i5-11th Gen": "ইন্টেল কোর আই৫ ১১তম জেন",
  "Intel Core i5-10th Gen": "ইন্টেল কোর আই৫ ১০ম জেন",
  "AMD Ryzen 5pro 2500u": "এএমডি রাইজেন ৫ প্রো ২৫০০ইউ",
  "Intel Core i7-8th Gen": "ইন্টেল কোর আই৭ ৮ম জেন",
  "Intel Core i5-8th Gen": "ইন্টেল কোর আই৫ ৮ম জেন",
  "Intel Core i5-6th Gen": "ইন্টেল কোর আই৫ ৬ষ্ঠ জেন",
  "Core I5 11th GEN": "কোর আই৫ ১১তম জেন",
  "Core i7-10th Gen": "কোর আই৭ ১০ম জেন",
  "AMD Ryzen 5 Surface Edition": "এএমডি রাইজেন ৫ সারফেস এডিশন",
  "i5-4th Gen": "আই৫ ৪র্থ জেন",
  "i5-6th Gen": "আই৫ ৬ষ্ঠ জেন",
  "i5-9th Gen": "আই৫ ৯ম জেন",
  "i5-8th Gen": "আই৫ ৮ম জেন",
  "8GB/ 256GB 14\"": "৮ জিবি র‍্যাম / ২৫৬ জিবি এসএসডি, ১৪\"",
  "16GB/ 512GB 14\"": "১৬ জিবি র‍্যাম / ৫১২ জিবি এসএসডি, ১৪\"",
  "8GB/ 256GB 14\" (Graphics 1GB)": "৮ জিবি র‍্যাম / ২৫৬ জিবি এসএসডি, ১৪\" (১ জিবি গ্রাফিক্স)",
  "8GB/ 256GB 15.6\" (Graphics 2GB)": "৮ জিবি র‍্যাম / ২৫৬ জিবি এসএসডি, ১৫.৬\" (২ জিবি গ্রাফিক্স)",
  "8GB/ 256GB 14\" (2GB Dedicated)": "৮ জিবি র‍্যাম / ২৫৬ জিবি এসএসডি, ১৪\" (২ জিবি ডেডিকেটেড গ্রাফিক্স)",
  "Intel Core i7-8th Gen 8GB/ 256GB 14\" (4GB Dedicated)": "ইন্টেল কোর আই৭ ৮ম জেন, ৮ জিবি/ ২৫৬ জিবি, ১৪\" (৪ জিবি ডেডিকেটেড গ্রাফিক্স)",
  "8GB/ 256GB 13.3\"": "৮ জিবি / ২৫৬ জিবি, ১৩.৩\"",
  "16GB/ 256GB 15.6\"": "১৬ জিবি / ২৫৬ জিবি, ১৫.৬\"",
  "16GB/ 256GB 14\"": "১৬ জিবি / ২৫৬ জিবি, ১৪\"",
  "16GB /512GB 14\"": "১৬ জিবি / ৫১২ জিবি, ১৪\"",
  "16GB/ 256GB": "১৬ জিবি / ২৫৬ জিবি",
  "16GB/ 256GB 15\"": "১৬ জিবি / ২৫৬ জিবি, ১৫\"",
  "8/256GB SSD": "৮ জিবি র‍্যাম / ২৫৬ জিবি এসএসডি",
  "65W output, One Year Warranty": "৬৫ওয়াট আউটপুট, ১ বছরের ওয়ারেন্টি",
  "65W output, Type-C interface, One Year Warranty": "৬৫ওয়াট আউটপুট, টাইপ-সি ইন্টারফেস, ১ বছরের ওয়ারেন্টি",
  "65W output, rectangular USB pin, One Year Warranty": "৬৫ওয়াট আউটপুট, ইউএসবি রেক্ট্যাঙ্গুলার পিন, ১ বছরের ওয়ারেন্টি",
  "65W output, large barrel connector, One Year Warranty": "৬৫ওয়াট আউটপুট, লার্জ ব্যারেল কানেক্টর, ১ বছরের ওয়ারেন্টি",
  "65W output, magnetic connector, One Year Warranty": "৬৫ওয়াট আউটপুট, ম্যাগনেটিক কানেক্টর, ১ বছরের ওয়ারেন্টি"
};

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const body = document.body;
  const header = document.querySelector(".header");
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const catalogGrid = document.getElementById("catalogGrid");
  
  // Modal Elements
  const modal = document.getElementById("detailsModal");
  const modalClose = document.getElementById("modalClose");
  
  // Carousel Elements
  const carouselTrack = document.querySelector(".carousel-track");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // State Variables
  let currentLang = "en";
  let activeFilter = "all";
  let carouselIndex = 0;

  // --- Initialize App ---
  renderCatalog();

  // --- Scroll Header Effect ---
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    highlightNavLinkOnScroll();
  });

  // --- Mobile Navigation Menu ---
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // --- Language Toggler ---
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "bn" : "en";
    body.setAttribute("data-lang", currentLang);
    body.lang = currentLang;

    // Toggle styling active label
    const enLabel = langToggle.querySelector(".en-lbl");
    const bnLabel = langToggle.querySelector(".bn-lbl");
    if (currentLang === "bn") {
      enLabel.classList.remove("active");
      bnLabel.classList.add("active");
    } else {
      bnLabel.classList.remove("active");
      enLabel.classList.add("active");
    }

    translateStaticUI();
    renderCatalog(); // re-render catalog with new language
  });

  function translateStaticUI() {
    const isBn = currentLang === "bn";
    const elementsToTranslate = document.querySelectorAll("[data-en][data-bn]");
    elementsToTranslate.forEach(el => {
      const translation = isBn ? el.getAttribute("data-bn") : el.getAttribute("data-en");
      
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", translation);
      } else {
        el.innerHTML = translation;
      }
    });
  }

  // --- Highlight Nav Link on Scroll ---
  function highlightNavLinkOnScroll() {
    const scrollPos = window.scrollY + 120;
    document.querySelectorAll("section").forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  // --- Dynamic Catalog Filtering & Rendering ---
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      activeFilter = btn.getAttribute("data-filter");
      renderCatalog();
    });
  });

  // Render product grid dynamically
  function renderCatalog() {
    const isBn = currentLang === "bn";
    catalogGrid.innerHTML = ""; // Clear existing grid items

    // Filter Database
    const filteredProducts = PRODUCT_DATABASE.filter(prod => {
      if (activeFilter === "all") return true;
      if (activeFilter === "hp") return prod.brand.toLowerCase() === "hp" && prod.category === "laptop";
      if (activeFilter === "lenovo") return prod.brand.toLowerCase() === "lenovo" && prod.category === "laptop";
      
      if (activeFilter === "dell-surface") {
        return (prod.brand.toLowerCase() === "dell" || prod.brand.toLowerCase() === "microsoft") && prod.category === "laptop";
      }
      
      if (activeFilter === "minipc") return prod.category === "minipc";
      if (activeFilter === "adapter") return prod.category === "adapter";
      if (activeFilter === "delivery-3h") return prod.status === "3 Hour";
      
      if (activeFilter === "under-30k") {
        return prod.price !== null && typeof prod.price === "number" && prod.price <= 30000;
      }
      return false;
    });

    if (filteredProducts.length === 0) {
      catalogGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
          <i class="fa-solid fa-laptop-slash" style="font-size: 2.5rem; margin-bottom: 15px; color: var(--text-muted);"></i>
          <p data-en="No products found in this category." data-bn="এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।">${isBn ? 'এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।' : 'No products found in this category.'}</p>
        </div>
      `;
      return;
    }

    filteredProducts.forEach(prod => {
      const card = document.createElement("div");
      card.className = "product-card";
      
      // Determine delivery badge
      let badgeHtml = "";
      if (prod.status === "3 Hour") {
        badgeHtml = `<div class="product-badge delivery-3h"><i class="fa-solid fa-bolt"></i> ${isBn ? "৩ ঘণ্টার ডেলিভারি" : "3-Hour Delivery"}</div>`;
      } else {
        badgeHtml = `<div class="product-badge">${isBn ? "স্টকে আছে" : "In Stock"}</div>`;
      }

      // Translate texts
      const modelTranslated = translate(prod.model);
      const brandTranslated = translate(prod.brand);
      const warrantyTranslated = translate(prod.warranty);

      // Specs display pills
      const specsArr = prod.specs.split(",");
      let specsPillsHtml = "";
      specsArr.forEach(spec => {
        specsPillsHtml += `<span class="spec-pill">${translate(spec.trim())}</span>`;
      });

      // Price or Call rendering
      let priceHtml = "";
      let buttonClass = "product-btn view-details-btn";
      let buttonText = isBn ? "বিস্তারিত দেখুন" : "View Specs";

      if (prod.price === null || prod.price === "Call for Price") {
        priceHtml = `
          <span class="price-label" style="color:#ef4444;">${isBn ? "মোবাইল ও হোয়াটসঅ্যাপ" : "Mobile & WhatsApp"}</span>
          <span class="price-val" style="font-size: 1.15rem; color: var(--accent-cyan);">01715-150902</span>
        `;
        buttonClass = "product-btn contact-btn";
        buttonText = isBn ? "কল করুন" : "Call Now";
      } else {
        const priceFormatted = isBn ? convertToBengaliDigits(prod.price.toLocaleString("en-US")) : prod.price.toLocaleString("en-US");
        priceHtml = `
          <span class="price-label">${isBn ? "মূল্য" : "Price"}</span>
          <span class="price-val">${priceFormatted} <span>BDT</span></span>
        `;
      }

      card.innerHTML = `
        ${badgeHtml}
        <div class="product-img-box">
          <img src="${prod.image}" alt="${prod.model}">
        </div>
        <div class="product-info">
          <span class="product-brand">${brandTranslated}</span>
          <h3 class="product-title">${modelTranslated}</h3>
          <div class="product-specs-preview">
            ${specsPillsHtml}
          </div>
          <div class="warranty-badge">
            <i class="fa-solid fa-shield"></i> ${warrantyTranslated} ${isBn ? "ওয়ারেন্টি" : "Warranty"}
          </div>
          <div class="product-footer">
            <div class="product-price">
              ${priceHtml}
            </div>
            <button class="${buttonClass}" data-id="${prod.id}">${buttonText}</button>
          </div>
        </div>
      `;

      // Set up click handlers
      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        if (prod.price === null || prod.price === "Call for Price") {
          window.location.href = "tel:01715-150902";
        } else {
          openSpecsModal(prod);
        }
      });

      catalogGrid.appendChild(card);
    });
  }

  // Helper Translate function
  function translate(str) {
    if (currentLang === "bn" && TRANSLATION_DICTIONARY[str]) {
      return TRANSLATION_DICTIONARY[str];
    }
    return str;
  }

  // --- Specifications Modal (Details) ---
  function openSpecsModal(prod) {
    const isBn = currentLang === "bn";
    const title = translate(prod.model);
    const brand = translate(prod.brand);
    
    // Split specifications into clean rows for representation
    const specsArr = prod.specs.split(",");
    
    // Label translations
    const labels = {
      en: {
        specHeading: "Specification Details",
        brand: "Product Brand",
        specs: "Specs & Hardware",
        warranty: "Warranty Plan",
        status: "Delivery Status",
        shipping: "Courier Delivery",
        shippingVal: "Nationwide Cash on Delivery",
        close: "Close Details"
      },
      bn: {
        specHeading: "কনফিগারেশন ডিটেইলস",
        brand: "ব্র্যান্ড নাম",
        specs: "হার্ডওয়্যার ও স্পেকস",
        warranty: "ওয়ারেন্টি পলিসি",
        status: "ডেলিভারি স্ট্যাটাস",
        shipping: "কুরিয়ার সার্ভিস",
        shippingVal: "সারাদেশে ক্যাশ অন ডেলিভারি সুবিধা",
        close: "বন্ধ করুন"
      }
    };

    const currentLabels = isBn ? labels.bn : labels.en;

    let specsRowsHtml = `
      <tr>
        <td class="label">${currentLabels.brand}</td>
        <td class="val" style="font-weight: 700;">${brand}</td>
      </tr>
    `;

    specsArr.forEach((spec, idx) => {
      specsRowsHtml += `
        <tr>
          <td class="label">${currentLabels.specs} ${idx + 1}</td>
          <td class="val">${translate(spec.trim())}</td>
        </tr>
      `;
    });

    specsRowsHtml += `
      <tr>
        <td class="label">${currentLabels.warranty}</td>
        <td class="val" style="color: var(--success); font-weight: 600;">
          <i class="fa-solid fa-shield-halved" style="margin-right:5px;"></i> ${translate(prod.warranty)} ${isBn ? "দিনের রিপ্লেসমেন্ট এবং সার্ভিস ওয়ারেন্টি" : "Warranty Period"}
        </td>
      </tr>
      <tr>
        <td class="label">${currentLabels.status}</td>
        <td class="val">
          <i class="fa-solid fa-truck" style="margin-right:5px; color:var(--accent-cyan);"></i> 
          ${prod.status === "3 Hour" ? (isBn ? "৩ ঘণ্টার মধ্যে শপ ডেলিভারি" : "Fast 3-Hour Shop Delivery") : (isBn ? "স্টকে সরাসরি বিক্রয়ের জন্য প্রস্তুত" : "In Stock, Ready to Buy")}
        </td>
      </tr>
      <tr>
        <td class="label">${currentLabels.shipping}</td>
        <td class="val">${currentLabels.shippingVal}</td>
      </tr>
    `;

    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalSpecsTable").innerHTML = specsRowsHtml;
    
    // Construct pre-filled WhatsApp message details
    const textMsg = encodeURIComponent(`Hi Hossains Computer, I am interested in buying: ${prod.brand} ${prod.model} (${prod.specs}). Is it available in stock?`);
    const waLink = `https://wa.me/8801715150902?text=${textMsg}`;
    
    const priceFormatted = isBn ? convertToBengaliDigits(prod.price.toLocaleString("en-US")) : prod.price.toLocaleString("en-US");
    const footerHtml = `
      <div class="product-price">
        <span class="price-label" data-en="Special Price" data-bn="বিশেষ মূল্য">${isBn ? 'বিশেষ মূল্য' : 'Special Price'}</span>
        <span class="price-val" style="font-size: 1.6rem;">${priceFormatted} <span>BDT</span></span>
      </div>
      <a href="${waLink}" target="_blank" class="btn btn-primary" style="padding: 10px 20px;">
        <i class="fab fa-whatsapp"></i> <span>${isBn ? 'হোয়াটসঅ্যাপে মেসেজ দিন' : 'Chat on WhatsApp'}</span>
      </a>
    `;
    
    document.getElementById("modalFooter").innerHTML = footerHtml;
    
    // Toggle active state
    modal.classList.add("active");
    body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("active");
    body.style.overflow = "auto";
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Numbers converter (EN digits to Bengali digits)
  function convertToBengaliDigits(numStr) {
    const englishDigits = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯',
      ',': ','
    };
    return numStr.toString().split('').map(char => englishDigits[char] || char).join('');
  }

  // --- Updates Slider Carousel ---
  function updateCarousel() {
    const cardWidth = carouselTrack.querySelector(".update-card").offsetWidth;
    const gap = 25; // CSS flexbox gap
    const scrollAmount = (cardWidth + gap) * carouselIndex;
    carouselTrack.style.transform = `translateX(-${scrollAmount}px)`;
  }

  nextBtn.addEventListener("click", () => {
    const cards = carouselTrack.querySelectorAll(".update-card");
    const visibleCards = window.innerWidth > 1024 ? 3 : (window.innerWidth > 768 ? 2 : 1);
    const maxIndex = cards.length - visibleCards;
    
    if (carouselIndex < maxIndex) {
      carouselIndex++;
    } else {
      carouselIndex = 0; // reset
    }
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    const cards = carouselTrack.querySelectorAll(".update-card");
    const visibleCards = window.innerWidth > 1024 ? 3 : (window.innerWidth > 768 ? 2 : 1);
    const maxIndex = cards.length - visibleCards;

    if (carouselIndex > 0) {
      carouselIndex--;
    } else {
      carouselIndex = maxIndex;
    }
    updateCarousel();
  });

  window.addEventListener("resize", () => {
    carouselIndex = 0;
    updateCarousel();
  });

  // --- Scroll-Triggered Fade-In Animations ---
  const scrollElements = document.querySelectorAll(".fade-in-scroll");
  
  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };
  
  const displayScrollElement = (element) => {
    element.classList.add("appear");
  };
  
  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.15)) {
        displayScrollElement(el);
      }
    });
  };

  window.addEventListener("scroll", () => {
    handleScrollAnimation();
  });

  // Trigger once initially
  handleScrollAnimation();
});
