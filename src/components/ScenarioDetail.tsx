import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TipItem {
  id: string;
  title: string;
  description: string;
  image?: string;
}

interface ScenarioDetailProps {
  id?: string;
  title?: string;
  description?: string;
  backgroundImage?: string;
  doTips?: TipItem[];
  dontTips?: TipItem[];
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
}

const ScenarioDetail: React.FC<ScenarioDetailProps> = ({
  id = "haunted-house",
  title = "Haunted House Survival",
  description = "Essential tips for surviving when trapped in a haunted house with malevolent spirits.",
  backgroundImage = "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80",
  doTips = [
    {
      id: "do-1",
      title: "Stay Together",
      description:
        "Never split up. The classic horror movie mistake is separating from your group.",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
    },
    {
      id: "do-2",
      title: "Keep Lights On",
      description:
        "Whenever possible, keep lights on and carry backup flashlights.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80",
    },
    {
      id: "do-3",
      title: "Document Evidence",
      description:
        "Use your phone to record any paranormal activity as evidence.",
      image:
        "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=400&q=80",
    },
  ],
  dontTips = [
    {
      id: "dont-1",
      title: "Don't Investigate Strange Noises Alone",
      description:
        'Never go check out that "strange noise" by yourself, especially in the basement or attic.',
      image:
        "https://images.unsplash.com/photo-1555696958-c5049b866f6f?w=400&q=80",
    },
    {
      id: "dont-2",
      title: "Don't Use Ouija Boards",
      description:
        "Avoid using spirit boards or attempting to communicate with entities.",
      image:
        "https://images.unsplash.com/photo-1635016288720-c52507b9a717?w=400&q=80",
    },
    {
      id: "dont-3",
      title: "Don't Ignore Warning Signs",
      description:
        "If locals warn you about the house or you notice blood dripping from walls, leave immediately.",
      image:
        "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&q=80",
    },
  ],
  isBookmarked = false,
  onBookmarkToggle = () => {},
}) => {
  const [bookmarked, setBookmarked] = useState(isBookmarked);

  const handleBookmarkClick = () => {
    setBookmarked(!bookmarked);
    onBookmarkToggle();
  };

  return (
    <div className="w-full min-h-screen bg-black text-white">
      {/* Hero section with background image */}
      <div
        className="relative h-80 bg-cover bg-center flex items-end"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.7)), url(${backgroundImage})`,
        }}
      >
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-end">
            <div>
              <Badge variant="destructive" className="mb-2">
                SURVIVAL GUIDE
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-red-600">
                {title}
              </h1>
              <p className="text-lg max-w-2xl">{description}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBookmarkClick}
              className="h-12 w-12 rounded-full bg-black/50 hover:bg-black/70"
            >
              {bookmarked ? (
                <BookmarkCheck className="h-6 w-6 text-red-500" />
              ) : (
                <Bookmark className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="do" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="do" className="text-lg">
              DO's
            </TabsTrigger>
            <TabsTrigger value="dont" className="text-lg">
              DON'Ts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="do" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doTips.map((tip) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-gray-900 border-gray-800 overflow-hidden h-full">
                    {tip.image && (
                      <div className="h-48 overflow-hidden">
                        <img
                          src={tip.image}
                          alt={tip.title}
                          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-green-500 mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-gray-300">{tip.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="dont" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dontTips.map((tip) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-gray-900 border-gray-800 overflow-hidden h-full">
                    {tip.image && (
                      <div className="h-48 overflow-hidden">
                        <img
                          src={tip.image}
                          alt={tip.title}
                          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-red-500 mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-gray-300">{tip.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ScenarioDetail;
