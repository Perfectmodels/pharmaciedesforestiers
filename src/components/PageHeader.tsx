
import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
  bgColor?: string;
  textColor?: string;
  align?: "left" | "center" | "right";
  withAnimation?: boolean;
  className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  children,
  bgColor = "bg-white",
  textColor = "text-primary",
  align = "left",
  withAnimation = true,
  className = "",
}) => {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const headerContent = (
    <div className={`px-4 py-8 md:py-12 ${bgColor} ${className}`}>
      <div className="container mx-auto">
        <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-4 ${textColor} ${alignmentClasses[align]}`}>
          {title}
        </h1>
        
        {description && (
          <p className={`text-base md:text-lg text-gray-600 mb-6 max-w-3xl ${alignmentClasses[align]} ${align === 'center' ? 'mx-auto' : ''}`}>
            {description}
          </p>
        )}
        
        {children}
      </div>
    </div>
  );

  if (withAnimation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {headerContent}
      </motion.div>
    );
  }

  return headerContent;
};

export default PageHeader;
