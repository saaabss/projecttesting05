import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface Category {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  dangerLevel: "low" | "medium" | "high" | "extreme";
}

interface CategoryGridProps {
  categories?: Category[];
}

const CategoryGrid = ({
  categories = defaultCategories,
}: CategoryGridProps) => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/scenario/${categoryId}`);
  };

  return (
    <div className="bg-black w-full p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer"
            onClick={() => handleCategoryClick(category.id)}
          >
            <Card className="overflow-hidden border-red-900 bg-gray-900 text-gray-100 h-full">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.imageUrl}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70" />
                <div className="absolute bottom-3 right-3">
                  <Badge
                    variant="destructive"
                    className={`${getDangerBadgeColor(category.dangerLevel)}`}
                  >
                    {category.dangerLevel.toUpperCase()}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-xl font-bold text-red-500 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-300 text-sm">{category.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const getDangerBadgeColor = (level: string) => {
  switch (level) {
    case "low":
      return "bg-yellow-700 hover:bg-yellow-600";
    case "medium":
      return "bg-orange-700 hover:bg-orange-600";
    case "high":
      return "bg-red-700 hover:bg-red-600";
    case "extreme":
      return "bg-purple-900 hover:bg-purple-800";
    default:
      return "bg-red-700 hover:bg-red-600";
  }
};

const defaultCategories: Category[] = [
  {
    id: "haunted-house",
    title: "Haunted House",
    description:
      "Learn how to survive when trapped in a house with malevolent spirits and supernatural entities.",
    imageUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    dangerLevel: "high",
  },
  {
    id: "zombie-outbreak",
    title: "Zombie Outbreak",
    description:
      "Essential survival tactics for when the dead rise and society collapses into chaos.",
    imageUrl:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&q=80",
    dangerLevel: "extreme",
  },
  {
    id: "slasher-chase",
    title: "Slasher Chase",
    description:
      "How to evade and outsmart masked killers with seemingly supernatural abilities to find you.",
    imageUrl:
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80",
    dangerLevel: "high",
  },
  {
    id: "demonic-possession",
    title: "Demonic Possession",
    description:
      "Identifying signs of possession and steps to take when a friend becomes a vessel for evil.",
    imageUrl:
      "https://images.unsplash.com/photo-1543187018-21e461e7795e?w=800&q=80",
    dangerLevel: "extreme",
  },
  {
    id: "alien-invasion",
    title: "Alien Invasion",
    description:
      "Tactics for surviving when extraterrestrial beings arrive with hostile intentions.",
    imageUrl:
      "https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=800&q=80",
    dangerLevel: "high",
  },
  {
    id: "cursed-objects",
    title: "Cursed Objects",
    description:
      "How to identify, handle, and neutralize items that carry deadly supernatural curses.",
    imageUrl:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    dangerLevel: "medium",
  },
];

export default CategoryGrid;
