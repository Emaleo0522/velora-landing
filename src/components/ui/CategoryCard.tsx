import Image from 'next/image';
import Link from 'next/link';
import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { name, image, href } = category;

  return (
    <Link
      href={href}
      className="group relative block aspect-[3/4] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      aria-label={`Ver categoría ${name}`}
    >
      {/* Background image with zoom on hover */}
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/75 via-[#1A1A2E]/20 to-transparent" />

      {/* Category name */}
      <div className="absolute inset-0 flex items-end justify-center pb-8">
        <h3 className="text-white text-2xl font-playfair font-semibold tracking-wide drop-shadow-sm">
          {name}
        </h3>
      </div>
    </Link>
  );
}
