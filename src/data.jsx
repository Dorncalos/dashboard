import { MdOutlineHome } from "react-icons/md";
import { LuUsers, LuUser } from "react-icons/lu";
import { BsBarChart } from "react-icons/bs";
import { MdOutlineBackup, MdOutlineSettings, MdFormatAlignLeft } from "react-icons/md";
import { LiaCalendar, LiaShoppingCartSolid } from "react-icons/lia";
import { PiNotePencil } from "react-icons/pi";
import { GrAppsRounded } from "react-icons/gr";
import { TbClipboardList } from "react-icons/tb";
import { RiFileList3Line, RiBloggerLine } from "react-icons/ri";


export const menu = [
    {
        id: 1,
        title: "main",
        listItems: [
            {
                id: 1,
                title: "HomePage",
                icon: MdOutlineHome,
                link: "/"
            },
            {
                id: 2,
                title: "Profile",
                icon: LuUser,
                link: "/"
            }
        ]
    },
    {
        id: 2,
        title: "lists",
        listItems: [
            {
                id: 1,
                title: "Users",
                icon: LuUsers,
                link: "/users"
            },
            {
                id: 2,
                title: "Products",
                icon: LiaShoppingCartSolid,
                link: "/products"
            },
            {
                id: 3,
                title: "Orders",
                icon: TbClipboardList,
                link: "/"
            },
            {
                id: 4,
                title: "Posts",
                icon: RiFileList3Line,
                link: "/"
            },
        ]
    },
    {
        id: 3,
        title: "general",
        listItems: [
            {
                id: 1,
                title: "Elements",
                icon: GrAppsRounded,
                link: "/"
            },
            {
                id: 2,
                title: "Notes",
                icon: PiNotePencil,
                link: "/"
            },
            {
                id: 1,
                title: "Forms",
                icon: MdFormatAlignLeft,
                link: "/"
            },
            {
                id: 2,
                title: "Calendar",
                icon: LiaCalendar,
                link: "/"
            }
        ]
    },
    {
        id: 4,
        title: "maintenance",
        listItems: [
            {
                id: 1,
                title: "Settings",
                icon: MdOutlineSettings,
                link: "/"
            },
            {
                id: 2,
                title: "Backups",
                icon: MdOutlineBackup,
                link: "/"
            }
        ]
    },
    {
        id: 5,
        title: "analytics",
        listItems: [
            {
                id: 1,
                title: "Charts",
                icon: BsBarChart,
                link: "/"
            },
            {
                id: 2,
                title: "Logs",
                icon: RiBloggerLine,
                link: "/"
            }
        ]
    },
]



export const topDealUsers = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        country: "USA",
        sales: "$ 150",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 2,
        name: "Don Carlos",
        email: "don.carlos@example.com",
        country: "USA",
        sales: "$ 730",
        avatar: "https://randomuser.me/api/portraits/men/38.jpg"
    },
    {
        id: 3,
        name: "Regan Ochieng",
        email: "regan.ochieng@example.com",
        country: "Singapore",
        sales: "$ 500",
        avatar: "https://randomuser.me/api/portraits/men/28.jpg"
    },
    {
        id: 4,
        name: "Jeph Hosea",
        email: "jeph.hosea@example.com",
        country: "Australia",
        sales: "$ 680",
        avatar: "https://randomuser.me/api/portraits/men/16.jpg"
    },
    {
        id: 5,
        name: "Jabes Odira",
        email: "jabes.odira@example.com",
        country: "China",
        sales: "$ 1500",
        avatar: "https://randomuser.me/api/portraits/men/40.jpg"
    },
    {
        id: 6,
        name: "Mercy Nevan",
        email: "mercy.nevan@example.com",
        country: "France",
        sales: "$ 200",
        avatar: "https://randomuser.me/api/portraits/women/99.jpg"
    },
    {
        id: 7,
        name: "Jeriah Chris",
        email: "jeriah.chris@example.com",
        country: "Canada",
        sales: "$ 700",
        avatar: "https://randomuser.me/api/portraits/men/12.jpg"
    }
]


export const chartBoxUser={
    color: "#8884d8",
    icon: "/UserIcon.svg",
    title: "Total Users",
    dataKey: "users",
    number: "11.238",
    percentage: 45,
    link: "/",
    duration: "this month",
    chartData: [
        { name: "Sun", users: 400 },
        { name: "Mon", users: 600 },
        { name: "Tue", users: 500 },
        { name: "Wed", users: 700 },
        { name: "Thu", users: 400 },
        { name: "Fri", users: 500 },
        { name: "Sat", users: 450 }, 
    ],
};

export const chartBoxProduct={
    color: "skyblue",
    icon: "/UserIcon.svg",
    title: "Total Products",
    dataKey: "products",
    number: "238",
    percentage: 21,
    link: "/",
    duration: "2 months ago",
    chartData: [
        { name: "Sun", products: 400 },
        { name: "Mon", products: 600 },
        { name: "Tue", products: 500 },
        { name: "Wed", products: 700 },
        { name: "Thu", products: 400 },
        { name: "Fri", products: 500 },
        { name: "Sat", products: 450 }, 
    ],
};

export const chartBoxConversion={
    color: "gold",
    icon: "/UserIcon.svg",
    title: "Total Ratio",
    dataKey: "ratio",
    number: "2.6",
    percentage: 12,
    chartData: [
        { name: "Sun", ratio: 400 },
        { name: "Mon", ratio: 600 },
        { name: "Tue", ratio: 500 },
        { name: "Wed", ratio: 700 },
        { name: "Thu", ratio: 400 },
        { name: "Fri", ratio: 500 },
        { name: "Sat", ratio: 450 }, 
    ],
};

export const barChartBoxRevenue={

    title: "Profit Earned",
    color: "#8884d8",
    dataKey: "profit",
    chartData: [
        {
            name: "Sun",
            profit: 4000,
        },
        {
            name: "MOn",
            profit: 3000,
        },
        {
            name: "Tue",
            profit: 2000,
        },
        {
            name: "Wed",
            profit: 2780,
        },
        {
            name: "Thu",
            profit: 1890,
        },
        {
            name: "Fri",
            profit: 2390,
        },
        {
            name: "Sat",
            profit: 3490,
        },
    ],
};

export const barChartBoxVisit={

    title: "Total Visit",
    color: "#FF8042",
    dataKey: "visit",
    chartData: [
        {
            name: "Sun",
            visit: 4000,
        },
        {
            name: "MOn",
            visit: 3000,
        },
        {
            name: "Tue",
            visit: 2000,
        },
        {
            name: "Wed",
            visit: 2780,
        },
        {
            name: "Thu",
            visit: 1890,
        },
        {
            name: "Fri",
            visit: 2390,
        },
        {
            name: "Sat",
            visit: 3490,
        },
    ],
};

export const userRows = [
    {
        id: 1,
        image: "https://randomuser.me/api/portraits/men/28.jpg",
        lastName: "Ochieng",
        firstName: "Regan",
        email: "regan.ochieng@example.com",
        phone: "123 456 789",
        createdAt: "12.02.2024",
        verified: true
        
    },
    {
        id: 2,
        image: "https://randomuser.me/api/portraits/men/99.jpg",
        lastName: "Odira",
        firstName: "Jabez",
        email: "jabez.odira@example.com",
        phone: "673 456 789",
        createdAt: "12.02.2024",
        verified: false
        
    },
    {
        id: 3,
        image: "https://randomuser.me/api/portraits/men/64.jpg",
        lastName: "Hosea",
        firstName: "Jeph",
        email: "jeph.hosea@example.com",
        phone: "123 578 672",
        createdAt: "12.02.2025",
        verified: true
        
    },
    {
        id: 4,
        image: "https://randomuser.me/api/portraits/women/28.jpg",
        lastName: "Nevan",
        firstName: "Mercy",
        email: "mercy.nevan@example.com",
        phone: "905 456 543",
        createdAt: "08.02.2024",
        verified: true
        
    },
    {
        id: 5,
        image: "https://randomuser.me/api/portraits/men/50.jpg",
        lastName: "Willis",
        firstName: "Ren",
        email: "ren.willis@example.com",
        phone: "895 456 000",
        createdAt: "20.02.2026",
        verified: false
        
    },
    {
        id: 6,
        image: "https://randomuser.me/api/portraits/women/30.jpg",
        lastName: "Nyakerario",
        firstName: "Winnie",
        email: "winnie.nyakerario@example.com",
        phone: "123 051 789",
        createdAt: "17.09.2024",
        verified: true
        
    },
    {
        id: 7,
        image: "https://randomuser.me/api/portraits/men/72.jpg",
        lastName: "Qochere",
        firstName: "Justus",
        email: "justus.qochere@example.com",
        phone: "024 456 411",
        createdAt: "01.10.2025",
        verified: true
        
    },
    {
        id: 8,
        image: "https://randomuser.me/api/portraits/women/15.jpg",
        lastName: "Achieng",
        firstName: "Wendy",
        email: "wendy.achieng@example.com",
        phone: "123 290 789",
        createdAt: "30.12.2024",
        verified: true
        
    },
    {
        id: 9,
        image: "https://randomuser.me/api/portraits/men/10.jpg",
        lastName: "Okoth",
        firstName: "Carlos",
        email: "carlos.okoth@example.com",
        phone: "470 456 789",
        createdAt: "12.02.2026",
        verified: false
        
    },

]

export const products = [
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "color": "white",
    "inStock": true,
    "createdAt": "12.05.2026"
  },
  {
    "id": 2,
    "title": "Mens Casual Premium Slim Fit T-Shirts ",
    "price": 22.3,
    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    "color": "black",
    "inStock": true,
    "createdAt": "10.05.2026"
  },
  {
    "id": 3,
    "title": "Mens Cotton Jacket",
    "price": 55.99,
    "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
    "color": "blue",
    "inStock": true,
    "createdAt": "27.08.2026"
  },
  {
    "id": 4,
    "title": "Mens Casual Slim Fit",
    "price": 15.99,
    "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    "color": "pink",
    "inStock": true,
    "createdAt": "01.05.2025"
  },
  {
    "id": 5,
    "title": "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    "price": 695,
    "description": "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
    "color": "red",
    "inStock": true,
    "createdAt": "12.06.2025"
  },
  {
    "id": 6,
    "title": "Solid Gold Petite Micropave ",
    "price": 168,
    "description": "Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
    "color": "blue",
    "inStock": false,
    "createdAt": "09.10.2026"
  },
  {
    "id": 7,
    "title": "White Gold Plated Princess",
    "price": 9.99,
    "description": "Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Gifts to spoil your love more for Engagement, Wedding, Anniversary, Valentine's Day...",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
    "color": "white",
    "inStock": true,
    "createdAt": "20.05.2026"
  },
  {
    "id": 8,
    "title": "Pierced Owl Rose Gold Plated Stainless Steel Double",
    "price": 10.99,
    "description": "Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
    "color": "white",
    "inStock": false,
    "createdAt": "29.05.2027"
  },
  {
    "id": 9,
    "title": "WD 2TB Elements Portable External Hard Drive - USB 3.0 ",
    "price": 64,
    "description": "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity; Compatibility Formatted NTFS for Windows 10, Windows 8.1, Windows 7; Reformatting may be required for other opecolor systems; Compatibility may vary depending on user’s hardware configuration and opecolor system",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
    "color": "yellow",
    "inStock": true,
    "createdAt": "01.12.2026"
  },
  {
    "id": 10,
    "title": "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
    "price": 109,
    "description": "Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
    "color": "red",
    "inStock": true,
    "createdAt": "12.05.2026"
  },
  {
    "id": 11,
    "title": "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
    "price": 109,
    "description": "3D NAND flash are applied to deliver high transfer speeds Remarkable transfer speeds that enable faster bootup and improved overall system performance. The advanced SLC Cache Technology allows performance boost and longer lifespan 7mm slim design suitable for Ultrabooks and Ultra-slim notebooks. Supports TRIM command, Garbage Collection technology, RAID, and ECC (Error Checking & Correction) to provide the optimized performance and enhanced reliability.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
    "color": "black",
    "inStock": true,
    "createdAt": "12.05.2026"
  },
  {
    "id": 12,
    "title": "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
    "price": 114,
    "description": "Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
    "color": "red",
    "inStock": true,
    "createdAt": "12.05.2026"
  },
  {
    "id": 13,
    "title": "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
    "price": 599,
    "description": "21. 5 inches Full HD (1920 x 1080) widescreen IPS display And Radeon free Sync technology. No compatibility for VESA Mount Refresh Rate: 75Hz - Using HDMI port Zero-frame design | ultra-thin | 4ms response time | IPS panel Aspect ratio - 16: 9. Color Supported - 16. 7 million colors. Brightness - 250 nit Tilt angle -5 degree to 15 degree. Horizontal viewing angle-178 degree. Vertical viewing angle-178 degree 75 hertz",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
    "color": "green",
    "inStock": true,
    "createdAt": "15.10.2026"
  },
  {
    "id": 14,
    "title": "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED ",
    "price": 999.99,
    "description": "49 INCH SUPER ULTRAWIDE 32:9 CURVED GAMING MONITOR with dual 27 inch screen side by side QUANTUM DOT (QLED) TECHNOLOGY, HDR support and factory calibration provides stunningly realistic and accurate color and contrast 144HZ HIGH REFRESH RATE and 1ms ultra fast response time work to eliminate motion blur, ghosting, and reduce input lag",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
    "color": "blue",
    "inStock": false,
    "createdAt": "17.02.2026"
  },
  {
    "id": 15,
    "title": "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
    "price": 56.99,
    "description": "Note:The Jackets is US standard size, Please choose size as your usual wear Material: 100% Polyester; Detachable Liner Fabric: Warm Fleece. Detachable Functional Liner: Skin Friendly, Lightweigt and Warm.Stand Collar Liner jacket, keep you warm in cold weather. Zippered Pockets: 2 Zippered Hand Pockets, 2 Zippered Pockets on Chest (enough to keep cards or keys)and 1 Hidden Pocket Inside.Zippered Hand Pockets and Hidden Pocket keep your things secure. Humanized Design: Adjustable and Detachable Hood and Adjustable cuff to prevent the wind and water,for a comfortable fit. 3 in 1 Detachable Design provide more convenience, you can separate the coat and inner as needed, or wear it together. It is suitable for different season and help you adapt to different climates",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
    "color": "gold",
    "inStock": true,
    "createdAt": "25.11.2026"
  },
  {
    "id": 16,
    "title": "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
    "price": 29.95,
    "description": "100% POLYURETHANE(shell) 100% POLYESTER(lining) 75% POLYESTER 25% COTTON (SWEATER), Faux leather material for style and comfort / 2 pockets of front, 2-For-One Hooded denim style faux leather jacket, Button detail on waist / Detail stitching at sides, HAND WASH ONLY / DO NOT BLEACH / LINE DRY / DO NOT IRON",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png",
    "color": "brown",
    "inStock": true,
    "createdAt": "13.10.2026"
  },
  {
    "id": 17,
    "title": "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
    "price": 39.99,
    "description": "Lightweight perfet for trip or casual wear---Long sleeve with hooded, adjustable drawstring waist design. Button and zipper front closure raincoat, fully stripes Lined and The Raincoat has 2 side pockets are a good size to hold all kinds of things, it covers the hips, and the hood is generous but doesn't overdo it.Attached Cotton Lined Hood with Adjustable Drawstrings give it a real styled look.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png",
    "color": "white",
    "inStock": true,
    "createdAt": "13.10.2026"
  },
  {
    "id": 18,
    "title": "MBJ Women's Solid Short Sleeve Boat Neck V ",
    "price": 9.85,
    "description": "95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline / Double stitching on bottom hem",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
    "color": "black",
    "inStock": true,
    "createdAt": "03.12.2025"
  },
  {
    "id": 19,
    "title": "Opna Women's Short Sleeve Moisture",
    "price": 7.95,
    "description": "100% Polyester, Machine wash, 100% cationic polyester interlock, Machine Wash & Pre Shrunk for a Great Fit, Lightweight, roomy and highly breathable with moisture wicking fabric which helps to keep moisture away, Soft Lightweight Fabric with comfortable V-neck collar and a slimmer fit, delivers a sleek, more feminine silhouette and Added Comfort",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png",
    "color": "brown",
    "inStock": true,
    "createdAt": "11.11.2025"
  },
  {
    "id": 20,
    "title": "DANVOUY Womens T Shirt Casual Cotton Short",
    "price": 12.99,
    "description": "95%Cotton,5%Spandex, Features: Casual, Short Sleeve, Letter Print,V-Neck,Fashion Tees, The fabric is soft and has some stretch., Occasion: Casual/Office/Beach/School/Home/Street. Season: Spring,Summer,Autumn,Winter.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
    "color": "black",
    "inStock": true,
    "createdAt": "18.07.2026"
  }
]

export const singleUser = {
    id: 1,
    title: "Don Carlos",
    image: "https://randomuser.me/api/portraits/men/64.jpg",
    info: {
        username: "Javada",
        fullname: "Don carlos",
        email: "doncarlos@gmail.com",
        phone: "543 900 654",
        status: "Verified"
    },
     chart:{
        dataKeys:[
            {name: "visits", color: "#82ca9d"},
            {name: "orders", color: "#8884d8"},
        ],
        data: [
            {
                name: "Sun",
                visits: 4290,
                orders: 3782
            },
            {
                name: "Mon",
                visits: 2800,
                orders: 2760
            },
            {
                name: "Tue",
                visits: 5800,
                orders: 3760
            },
            {
                name: "Wed",
                visits: 6320,
                orders: 3411
            },
            {
                name: "Thu",
                visits: 2700,
                orders: 2140
            },
            {
                name: "Fri",
                visits: 5000,
                orders: 4620
            },
            {
                name: "Sat",
                visits: 3728,
                orders: 3459
            }
        ]
    },
    activities: [
        {
            text: "Don Carlos Purchased a 94 inch Smart TV ",
            time: "3 days ago"
        },
        {
            text: "Don Carlos Purchased a Samsung Galaxy S24 Ultra ",
            time: "2 days ago"
        },
        {
            text: "Don Carlos returned New AI Smart Watch ",
            time: "1 week ago"
        },
        {
            text: "Don Carlos reordered a 94 inch Smart TV ",
            time: "10 days ago"
        },
        {
            text: "Don Carlos shipped brand new Mercedes S 450 ",
            time: "1 day ago"
        },
    ]
}

export const singleProduct = {
    id: 1,
    title: "Play Station 5 digital edition",
    image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
    info: {
        productId: "UXafr44vjccRTW620KZ12",
        color: "white",
        price: "6582.99",
        producer: "Sony",
        export: "China"
    },
    chart:{
        dataKeys:[
            {name: "visits", color: "#82ca9d"},
            {name: "orders", color: "#8884d8"},
        ],
        data: [
            {
                name: "Sun",
                visits: 4290,
                orders: 3782
            },
            {
                name: "Mon",
                visits: 2800,
                orders: 2760
            },
            {
                name: "Tue",
                visits: 5800,
                orders: 3760
            },
            {
                name: "Wed",
                visits: 6320,
                orders: 3411
            },
            {
                name: "Thu",
                visits: 2700,
                orders: 2140
            },
            {
                name: "Fri",
                visits: 5000,
                orders: 4620
            },
            {
                name: "Sat",
                visits: 3728,
                orders: 3459
            }
        ]
    },
    activities: [
        {
            text: "Don Carlos Purchased a 94 inch Smart TV ",
            time: "3 days ago"
        },
        {
            text: "Don Carlos Purchased a Samsung Galaxy S24 Ultra ",
            time: "2 days ago"
        },
        {
            text: "Don Carlos returned New AI Smart Watch ",
            time: "1 week ago"
        },
        {
            text: "Don Carlos reordered a 94 inch Smart TV ",
            time: "10 days ago"
        },
        {
            text: "Don Carlos shipped brand new Mercedes S 450 ",
            time: "1 day ago"
        },
    ]
}

