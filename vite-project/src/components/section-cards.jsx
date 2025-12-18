import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";


const categories = [
  {
    name: "Single Category",
    items: [
      { title: "Meal Donation", img: "/images/meal.png" },
      { title: "Daig Donation", img: "/images/daig.png" },
      { title: "Ramzan Donation", img: "/images/ramzan.png" },
      { title: "Quran Donation", img: "/images/quran.png" },
      { title: "Clothes Donation", img: "/images/clothes.png" },
      { title: "Tree Donation", img: "/images/tree.png" },
    ],
  },
  {
    name: "Grouped Category",
    items: [
      { title: "Orphan Support", img: "/images/orphan.png" },
      { title: "Medical Support", img: "/images/medical.png" },
      { title: "Portable House", img: "/images/house.png" },
      { title: "Masjid Maintenance", img: "/images/masjid.png" },
      { title: "Marriage Support", img: "/images/marriage.png" },
      { title: "Widow Family Support", img: "/images/widow.png" },
      { title: "Small Business Setup", img: "/images/business.png" },
      { title: "Clothes", img: "/images/clothes.png" },
      { title: "Wheel Chair", img: "/images/wheel.png" },
      { title: "Donate Blood", img: "/images/blood.png" },
      { title: "Daig Donation", img: "/images/daig.png" },
      { title: "Meal Donation", img: "/images/meal.png" },
      { title: "Water Cooler", img: "/images/watercooler.png" },
      { title: "Masjid Construction", img: "/images/masjid.png" },
      { title: "Other", img: "/images/other.png" },
      { title: "Education Support", img: "/images/education.png" },
      { title: "Donate Quran", img: "/images/quran.png" },
      { title: "Hajj and Umrah", img: "/images/hajj.png" },
      { title: "Flood Relief", img: "/images/flood.png" },
    ],
  },
];

export function SectionCards() {
  return (
    
    <div className="p-6 space-y-12">
      {categories.map((category, idx) => (
        <div key={idx}>
          
          {/* Category Heading */}
          <h2 className="text-2xl font-bold mb-6 text-green-700">
            {category.name}
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {category.items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card
                  className="group flex flex-col items-center justify-center 
                             p-6 rounded-3xl shadow-lg h-56 cursor-pointer
                             bg-gradient-to-br from-green-50 to-white 
                             border border-green-200 
                             transition-all duration-300 
                             hover:-translate-y-3 hover:shadow-2xl hover:border-green-400
                             hover:bg-gradient-to-tr hover:from-green-100 hover:to-green-50"
                >
                  {/* Icon wrapper */}
                  <div className="flex items-center justify-center w-28 h-28 mb-4 
                                  rounded-full bg-green-100 shadow-inner
                                  group-hover:scale-110 transform transition-transform duration-300">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-16 h-16 object-contain"
                    />
                  </div>

                  <CardContent className="p-0 text-center">
                    <h3 className="text-base font-semibold text-gray-700 group-hover:text-green-700 transition-colors">
                      {item.title}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
