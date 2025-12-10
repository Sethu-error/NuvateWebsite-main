"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import sidebarConfig from "@/app/mockJson/sidebar.json";
import { getIcon } from "@/lib/iconLoader";

export function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { settings, menu } = sidebarConfig;

  const [expandedItems, setExpandedItems] = useState(
    menu.filter((m) => m.children).map((m) => m.title)
  );

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((i) => i !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <div
      style={{
        width: isCollapsed ? settings.collapsedWidth : settings.expandedWidth,
        borderColor:
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? settings.borderColorDark
            : settings.borderColorLight
      }}
      className={cn(
        "h-screen glass border-r transition-all duration-300"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <h2 className="text-lg font-bold text-gradient">Admin Panel</h2>
          )}

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {isCollapsed ? "☰" : "✕"}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {menu.map((item) => {
            const Icon = getIcon(item.icon);
            const hasChildren = item.children?.length;
            const isExpanded = expandedItems.includes(item.title);
            const itemActive = isActive(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => {
                    if (hasChildren && !isCollapsed) {
                      e.preventDefault();
                      toggleExpanded(item.title);
                    }
                  }}
                  style={{
                    backgroundColor: itemActive ? settings.activeBg : undefined,
                    color: itemActive ? settings.activeText : undefined
                  }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition",
                    "hover:bg-gray-100 dark:hover:bg-gray-800",
                    isCollapsed && "justify-center"
                  )}
                >
                  <Icon className="w-5 h-5" />

                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-sm font-medium">{item.title}</span>
                      {hasChildren && (
                        <motion.div
                          animate={{ rotate: isExpanded ? 90 : 0 }}
                          transition={{ duration: settings.animationSpeed }}
                        >
                          <span>›</span>
                        </motion.div>
                      )}
                    </>
                  )}
                </Link>

                {/* Children */}
                <AnimatePresence>
                  {hasChildren && isExpanded && !isCollapsed && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: settings.animationSpeed }}
                      className="ml-6 mt-1 space-y-1"
                    >
                      {item.children?.map((child) => {
                        const ChildIcon = getIcon(child.icon);
                        const childActive = isActive(child.href);

                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              style={{
                                backgroundColor: childActive
                                  ? settings.activeBg
                                  : undefined,
                                color: childActive
                                  ? settings.activeText
                                  : undefined
                              }}
                              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                            >
                              <ChildIcon className="w-4 h-4" />
                              <span>{child.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
