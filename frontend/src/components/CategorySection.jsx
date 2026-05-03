import React from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Coffee, Utensils, Watch, MonitorPlay, Dumbbell, Sofa, Sparkles } from 'lucide-react';

const categories = [
  { name: 'Clothing', icon: Shirt, color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', link: '/?category=Clothing' },
  { name: 'Kitchen', icon: Coffee, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400', link: '/?category=Kitchen' },
  { name: 'Home', icon: Sofa, color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400', link: '/?category=Home' },
  { name: 'Accessories', icon: Watch, color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400', link: '/?category=Accessories' },
  { name: 'Sports', icon: Dumbbell, color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400', link: '/?category=Sports' },
  { name: 'Electronics', icon: MonitorPlay, color: 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200', link: '/?category=Electronics' },
  { name: 'Beauty', icon: Sparkles, color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400', link: '/?category=Beauty' },
  { name: 'Dining', icon: Utensils, color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400', link: '/?category=Dining' }
];

const CategorySection = () => {
  return (
    <div className="py-12 bg-white dark:bg-gray-900/30 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Find exactly what you're looking for</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link 
                key={category.name} 
                to={category.link}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg ${category.color} shadow-sm`}>
                  <Icon size={32} />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 text-center">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
