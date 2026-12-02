"use client";

import { PUBLIC_APPLICATION_URL } from "@/lib/public-application";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export function FloatingCTA() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Show immediately on mobile
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setIsVisible(true);
      // Single bounce animation on mount
      setTimeout(() => setHasAnimated(true), 1000);
    } else {
      const handleScroll = () => {
        const scrolled = window.scrollY > 300;
        setIsVisible(scrolled);
      };

      window.addEventListener("scroll", handleScroll);
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  if (!isVisible || (pathname === "/apply" || pathname === "/templates" || pathname === "/review-inbox" || pathname === "/" || pathname.startsWith("/acquisition") || pathname.startsWith("/deal") || pathname.startsWith("/underwriting-support") || pathname.startsWith("/ownership-waterfall"))) return null;

  return (
    <a
      href={PUBLIC_APPLICATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 md:hidden ${!hasAnimated ? 'animate-bounce' : ''}`}
      aria-label="Apply to work with SCA"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
