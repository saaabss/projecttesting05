import React, { useState } from "react";
import { Search, Bookmark, BookOpen, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import CategoryGrid from "./CategoryGrid";
import HorrorQuiz from "./HorrorQuiz";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarkedTips, setBookmarkedTips] = useState<any[]>([]);

  // Mock data for bookmarked tips
  const mockBookmarkedTips = [
    {
      id: "1",
      title: "Haunted House Survival",
      description: "Essential tips for surviving a night in a haunted house",
      imageUrl:
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
    },
    {
      id: "2",
      title: "Zombie Outbreak Defense",
      description: "How to defend yourself during a zombie apocalypse",
      imageUrl:
        "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&q=80",
    },
    {
      id: "3",
      title: "Slasher Evasion Tactics",
      description: "Techniques to avoid becoming the next victim",
      imageUrl:
        "https://images.unsplash.com/photo-1526259103559-8a73b13b3d7c?w=800&q=80",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header with blood drip effect */}
      <header className="relative py-8 px-6 md:px-12 bg-gradient-to-b from-black to-red-950">
        <div
          className="absolute bottom-0 left-0 right-0 h-4 bg-red-900 opacity-70"
          style={{
            clipPath:
              "polygon(0% 0%, 5% 60%, 10% 0%, 15% 80%, 20% 40%, 25% 100%, 30% 0%, 35% 60%, 40% 20%, 45% 100%, 50% 0%, 55% 80%, 60% 40%, 65% 100%, 70% 0%, 75% 60%, 80% 20%, 85% 100%, 90% 0%, 95% 80%, 100% 40%)",
          }}
        ></div>

        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 50 }}
          className="container mx-auto flex flex-col items-center"
        >
          <h1
            className="text-4xl md:text-6xl font-bold text-red-600 mb-4 tracking-wider"
            style={{ fontFamily: '"Creepster", cursive' }}
          >
            HORROR MOVIE SURVIVAL GUIDE
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 text-center max-w-2xl">
            Learn how to survive scenarios commonly found in horror movies
          </p>

          {/* Search bar */}
          <div className="relative w-full max-w-md mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for survival tips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-900 border-red-800 text-white placeholder:text-gray-500 focus:border-red-600 w-full"
            />
          </div>
        </motion.div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs defaultValue="categories" className="w-full">
          <TabsList className="grid grid-cols-3 max-w-md mx-auto mb-8 bg-gray-900 border border-red-900">
            <TabsTrigger
              value="categories"
              className="data-[state=active]:bg-red-900 data-[state=active]:text-white flex items-center gap-2"
            >
              <BookOpen size={18} />
              <span className="hidden sm:inline">Categories</span>
            </TabsTrigger>
            <TabsTrigger
              value="bookmarks"
              className="data-[state=active]:bg-red-900 data-[state=active]:text-white flex items-center gap-2"
            >
              <Bookmark size={18} />
              <span className="hidden sm:inline">Bookmarks</span>
            </TabsTrigger>
            <TabsTrigger
              value="quiz"
              className="data-[state=active]:bg-red-900 data-[state=active]:text-white flex items-center gap-2"
            >
              <BrainCircuit size={18} />
              <span className="hidden sm:inline">Horror IQ Quiz</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="mt-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h2
                variants={itemVariants}
                className="text-2xl font-bold mb-6 text-red-500"
              >
                Horror Scenario Categories
              </motion.h2>
              <CategoryGrid />
            </motion.div>
          </TabsContent>

          <TabsContent value="bookmarks" className="mt-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h2
                variants={itemVariants}
                className="text-2xl font-bold mb-6 text-red-500"
              >
                Your Bookmarked Survival Tips
              </motion.h2>

              {bookmarkedTips.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockBookmarkedTips.map((tip) => (
                    <motion.div
                      key={tip.id}
                      variants={itemVariants}
                      className="bg-gray-900 border border-red-900 rounded-lg overflow-hidden hover:border-red-600 transition-colors"
                    >
                      <div className="h-48 overflow-hidden">
                        <img
                          src={tip.imageUrl}
                          alt={tip.title}
                          className="w-full h-full object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="text-xl font-bold text-red-500 mb-2">
                          {tip.title}
                        </h3>
                        <p className="text-gray-300">{tip.description}</p>
                        <button
                          className="mt-4 text-sm text-red-500 hover:text-red-400 flex items-center gap-1"
                          onClick={() =>
                            setBookmarkedTips(
                              bookmarkedTips.filter((b) => b.id !== tip.id),
                            )
                          }
                        >
                          <Bookmark size={16} /> Remove bookmark
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  variants={itemVariants}
                  className="text-center py-12 bg-gray-900 rounded-lg border border-red-900"
                >
                  <Bookmark size={48} className="mx-auto text-red-600 mb-4" />
                  <p className="text-gray-300">
                    You haven't bookmarked any survival tips yet.
                  </p>
                  <p className="text-gray-400 mt-2">
                    Browse categories and save your favorite tips for quick
                    reference.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="quiz" className="mt-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h2
                variants={itemVariants}
                className="text-2xl font-bold mb-6 text-red-500"
              >
                Horror Movie IQ Quiz
              </motion.h2>
              <HorrorQuiz />
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-red-900 py-6 mt-12">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Horror Movie Survival Guide</p>
          <p className="mt-2 text-sm">
            Stay alive. Don't split up. Don't say "I'll be right back."
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
